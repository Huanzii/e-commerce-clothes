import { useState, useEffect } from "react";
import { useNavigate, Navigate } from "react-router";
import { orderService } from "@/services/orderService";
import { cartService } from "@/services/cartService";
import { useCartStore } from "@/stores/useCartStore";
import { useAuthStore } from "@/stores/useAuthStore";
import { toast } from "sonner";
import Spinner from "@/components/ui/Spinner";
import type { ShippingAddress, PaymentMethod } from "@/types/order";

const CITIES = ["Hà Nội", "TP. Hồ Chí Minh", "Đà Nẵng", "Hải Phòng", "Cần Thơ", "Khác"];

const emptyAddress: ShippingAddress = {
  fullName: "", phone: "", address: "", ward: "", district: "", city: "",
};

export default function CheckoutPage() {
  const { items, total, clearCartLocal } = useCartStore();
  const { user } = useAuthStore();
  const navigate = useNavigate();
  const [form, setForm] = useState<ShippingAddress>(emptyAddress);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("cod");
  const [note, setNote] = useState("");
  const [loading, setLoading] = useState(false);

  const shippingFee = total >= 500000 ? 0 : 30000;

  useEffect(() => {
    if (user) {
      setForm((f) => ({ ...f, fullName: user.displayName, phone: user.phone || "" }));
    }
  }, [user]);

  if (!user) return <Navigate to="/signin" />;
  if (items.length === 0) return <Navigate to="/cart" />;

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm((f) => ({ ...f, [e.target.name]: e.target.value }));
  };

  const validate = () => {
    const required = ["fullName", "phone", "address", "ward", "district", "city"] as const;
    for (const field of required) {
      if (!form[field].trim()) { toast.error(`Vui lòng điền ${field}`); return false; }
    }
    if (!/^(0|\+84)[0-9]{8,10}$/.test(form.phone)) {
      toast.error("Số điện thoại không hợp lệ"); return false;
    }
    return true;
  };

  const handleSubmit = async () => {
    if (!validate()) return;
    setLoading(true);
    try {
      const { orderId } = await orderService.createOrder({ shippingAddress: form, paymentMethod, note });
      clearCartLocal();
      await cartService.clearCart();
      navigate(`/orders/${orderId}?success=1`);
    } catch (error: any) {
      toast.error(error.response?.data?.message || "Đặt hàng thất bại, vui lòng thử lại");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-8">Thanh toán</h1>

      <div className="grid md:grid-cols-5 gap-8">
        {/* Form */}
        <div className="md:col-span-3 space-y-6">
          <section>
            <h2 className="font-bold mb-4 text-lg">Địa chỉ giao hàng</h2>
            <div className="grid grid-cols-2 gap-3">
              {[
                { name: "fullName", label: "Họ và tên", colSpan: "col-span-2" },
                { name: "phone", label: "Số điện thoại", colSpan: "" },
                { name: "address", label: "Số nhà, tên đường", colSpan: "col-span-2" },
                { name: "ward", label: "Phường / Xã", colSpan: "" },
                { name: "district", label: "Quận / Huyện", colSpan: "" },
              ].map((f) => (
                <div key={f.name} className={f.colSpan}>
                  <label className="block text-xs font-medium text-gray-500 mb-1">{f.label}</label>
                  <input
                    name={f.name}
                    value={(form as any)[f.name]}
                    onChange={handleChange}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-black transition-colors"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Tỉnh / Thành phố</label>
                <select
                  name="city"
                  value={form.city}
                  onChange={handleChange}
                  className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-black"
                >
                  <option value="">Chọn tỉnh / thành</option>
                  {CITIES.map((c) => <option key={c}>{c}</option>)}
                </select>
              </div>
            </div>
          </section>

          <section>
            <h2 className="font-bold mb-4 text-lg">Phương thức thanh toán</h2>
            <div className="space-y-2">
              {[
                { value: "cod", label: "Thanh toán khi nhận hàng (COD)", icon: "💵" },
                { value: "vnpay", label: "Thanh toán online (VNPay)", icon: "💳" },
              ].map((m) => (
                <label
                  key={m.value}
                  className={`flex items-center gap-3 p-4 border rounded-xl cursor-pointer transition-all ${paymentMethod === m.value ? "border-black bg-gray-50" : "border-gray-200 hover:border-gray-300"}`}
                >
                  <input
                    type="radio"
                    name="payment"
                    value={m.value}
                    checked={paymentMethod === m.value}
                    onChange={() => setPaymentMethod(m.value as PaymentMethod)}
                    className="accent-black"
                  />
                  <span className="text-xl">{m.icon}</span>
                  <span className="text-sm font-medium">{m.label}</span>
                </label>
              ))}
            </div>
          </section>

          <section>
            <h2 className="font-bold mb-3 text-lg">Ghi chú đơn hàng</h2>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Ghi chú cho người giao hàng (không bắt buộc)"
              rows={3}
              className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:border-black resize-none"
            />
          </section>
        </div>

        {/* Summary */}
        <div className="md:col-span-2">
          <div className="bg-gray-50 rounded-2xl p-5 sticky top-24">
            <h2 className="font-bold mb-4">Đơn hàng ({items.length} sản phẩm)</h2>
            <div className="space-y-3 max-h-64 overflow-y-auto mb-4">
              {items.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <img src={item.product.images[0]?.url} className="w-14 h-14 object-cover rounded-lg bg-gray-200" />
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium line-clamp-2">{item.product.name}</p>
                    <p className="text-xs text-gray-400">{item.size} / {item.color} × {item.quantity}</p>
                    <p className="text-xs font-semibold">{(item.price * item.quantity).toLocaleString("vi-VN")}₫</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="border-t pt-3 space-y-1.5 text-sm">
              <div className="flex justify-between text-gray-500">
                <span>Tạm tính</span><span>{total.toLocaleString("vi-VN")}₫</span>
              </div>
              <div className="flex justify-between text-gray-500">
                <span>Phí ship</span>
                <span className={shippingFee === 0 ? "text-green-500 font-medium" : ""}>
                  {shippingFee === 0 ? "Miễn phí" : `${shippingFee.toLocaleString("vi-VN")}₫`}
                </span>
              </div>
              <div className="flex justify-between font-bold text-base border-t pt-2">
                <span>Tổng</span><span>{(total + shippingFee).toLocaleString("vi-VN")}₫</span>
              </div>
            </div>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="mt-5 w-full bg-black text-white py-3.5 rounded-xl font-semibold hover:bg-gray-800 transition-colors disabled:opacity-50 flex items-center justify-center gap-2"
            >
              {loading ? <><Spinner size="sm" /> Đang xử lý...</> : "Xác nhận đặt hàng"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}