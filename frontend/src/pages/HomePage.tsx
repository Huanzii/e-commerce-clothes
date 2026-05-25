import { useEffect, useState } from "react";
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { productService } from "@/services/productService";
import ProductCard from "@/components/product/ProductCard";
import type { Product } from "@/types/product";

export default function HomePage() {
  const [newProducts, setNewProducts] = useState<Product[]>([]);
  const [hotProducts, setHotProducts] = useState<Product[]>([]);

  useEffect(() => {
    productService.getProducts({ limit: 8, sort: "-createdAt" }).then((d) => setNewProducts(d.products));
    productService.getProducts({ limit: 4, sort: "-sold" }).then((d) => setHotProducts(d.products));
  }, []);

  return (
    <div>
      {/* Hero Banner */}
      <section className="bg-gray-50 py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm font-medium tracking-widest text-rose-500 uppercase mb-3">Bộ sưu tập mới</p>
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight leading-tight">
            Thời trang<br />
            <span className="text-gray-300">dành cho bạn</span>
          </h1>
          <p className="mt-6 text-gray-500 text-lg max-w-xl mx-auto">
            Khám phá hàng ngàn mẫu quần áo thời thượng, phong cách và chất lượng cao.
          </p>
          <div className="mt-8 flex gap-3 justify-center">
            <Link
              to="/products"
              className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors"
            >
              Khám phá ngay
            </Link>
            <Link
              to="/products?sort=-sold"
              className="border border-gray-200 px-8 py-3 rounded-full font-medium hover:border-black transition-colors"
            >
              Bán chạy
            </Link>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Áo", emoji: "👕", href: "/products?category=ao", bg: "bg-blue-50" },
            { label: "Quần", emoji: "👖", href: "/products?category=quan", bg: "bg-rose-50" },
            { label: "Váy", emoji: "👗", href: "/products?category=vay", bg: "bg-purple-50" },
            { label: "Phụ kiện", emoji: "🧣", href: "/products?category=phu-kien", bg: "bg-amber-50" },
          ].map((cat) => (
            <Link key={cat.label} to={cat.href}
              className={`${cat.bg} rounded-2xl p-6 text-center hover:scale-[1.02] transition-transform`}>
              <p className="text-4xl mb-2">{cat.emoji}</p>
              <p className="font-semibold">{cat.label}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Sản phẩm mới */}
      <section className="max-w-7xl mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Mới nhất</h2>
          <Link to="/products" className="text-sm text-gray-500 hover:text-black flex items-center gap-1">
            Xem tất cả <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {newProducts.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>

      {/* Banner giữa */}
      <section className="bg-black text-white mx-4 rounded-3xl my-12 max-w-7xl md:mx-auto py-16 px-8 text-center">
        <p className="text-rose-400 text-sm font-medium tracking-widest uppercase mb-2">Limited offer</p>
        <h2 className="text-4xl font-bold">Free ship đơn từ 500k</h2>
        <p className="text-gray-400 mt-2">Áp dụng toàn quốc, không giới hạn sản phẩm</p>
        <Link to="/products" className="mt-6 inline-block bg-white text-black px-8 py-3 rounded-full font-medium hover:bg-gray-100">
          Mua ngay
        </Link>
      </section>

      {/* Bán chạy */}
      <section className="max-w-7xl mx-auto px-4 py-8 mb-12">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">🔥 Bán chạy nhất</h2>
          <Link to="/products?sort=-sold" className="text-sm text-gray-500 hover:text-black flex items-center gap-1">
            Xem tất cả <ArrowRight size={14} />
          </Link>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {hotProducts.map((p) => <ProductCard key={p._id} product={p} />)}
        </div>
      </section>
    </div>
  );
}