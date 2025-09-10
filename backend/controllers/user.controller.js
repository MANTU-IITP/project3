import User from "../model/user.model.js";

export const getCurrentUser = async (req, res) => {
  try {
    const user = await User.findById(req.userId)
      .select("-password")
      .populate("listing","title description  image1 image2 image3 rent category city landMark"); // 👈 इससे full listing data आएगा

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("getCurrentUser error:", error.message);
    res.status(500).json({ message: "Server error", error: error.message });
  }
};
