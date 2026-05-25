import User from '../models/User.js';

export const authMe = async (req, res) => {
    try {
        
        const userId = req.user.userId ?? req.user._id;

        if (!userId) {
            return res.status(401).json({ message: "Không xác định được người dùng" });
        }

        const user = await User.findById(userId).select('-hashPassword');

        if (!user) {
            return res.status(404).json({ message: "Không tìm thấy người dùng" });
        }

        return res.status(200).json({ user });
    } catch (error) {
        console.error("authMe error:", error);
        return res.status(500).json({ message: "Lỗi máy chủ" });
    }
};

export const updateMe = async (req, res) => {
    try {
        const userId = req.user.userId ?? req.user._id;
        const { displayName, phone, bio } = req.body;

        const user = await User.findByIdAndUpdate(
            userId,
            { displayName, phone, bio },
            { new: true, runValidators: true }
        ).select('-hashPassword');

        return res.status(200).json({ user });
    } catch (error) {
        console.error("updateMe error:", error);
        return res.status(500).json({ message: "Lỗi máy chủ" });
    }
};

export const changePassword = async (req, res) => {
    try {
        const { currentPassword, newPassword } = req.body;
        const user = await User.findById(req.user.userId);
        if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng" });

        const bcrypt = await import('bcrypt');
        const isCorrect = await bcrypt.default.compare(currentPassword, user.hashPassword);
        if (!isCorrect) return res.status(400).json({ message: "Mật khẩu hiện tại không đúng" });

        user.hashPassword = await bcrypt.default.hash(newPassword, 10);
        await user.save();

        return res.status(200).json({ message: "Đổi mật khẩu thành công" });
    } catch (error) {
        return res.status(500).json({ message: "Lỗi máy chủ" });
    }
};