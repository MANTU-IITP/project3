import uploadOnCloudinary from "../config/cloudinary.js";
import Listing from "../model/listing.model.js";
import User from "../model/user.model.js";

export const addListing = async (req, res) => {
  try {
    // 🔹 Auth middleware se user ID
    const host = req.user?._id||req.userId; 
    console.log("Host ID from middleware:", host);

    // 🔹 Form data
    const { title, description, rent, city, landMark, category } = req.body;
    console.log("Received form data:", { title, description, rent, city, landMark, category });

    // 🔹 Images (optional)
    let image1 = req.files?.image1 ? await uploadOnCloudinary(req.files.image1[0].path) : null;
    let image2 = req.files?.image2 ? await uploadOnCloudinary(req.files.image2[0].path) : null;
    let image3 = req.files?.image3 ? await uploadOnCloudinary(req.files.image3[0].path) : null;

    console.log("Uploaded image URLs:", { image1, image2, image3 });

    // 🔹 Create listing
    const listing = await Listing.create({
      title,
      description,
      rent,
      city,
      landMark,
      category,
      host,
      image1,
      image2,
      image3,
    });
    console.log("New listing created:", listing);

    // 🔹 Push listing to user
    const updatedUser = await User.findByIdAndUpdate(
      host,
      { $push: { listing: listing._id } },
      { new: true }
    );

    console.log("User after push:", updatedUser);

    res.status(201).json({ success: true, listing });
  } catch (error) {
    console.error("Add listing error:", error);
    res.status(500).json({ message: "Error while adding listing" });
  }
};

export const getlisting = async (req, res) => {
  try {
    let listing = await Listing.find().sort({ createdAt: -1 });
    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json({ message: `getListing error ${error}` });
  }
};



export const findListing = async (req, res) => {
  try {
    let { id } = req.params;
    let listing = await Listing.findById(id);

    if (!listing) {
      return res.status(404).json({ message: "listing not found" });
    }

    res.status(200).json(listing);
  } catch (error) {
    res.status(500).json(`findListing error ${error}`);
  }
};



export const updateListing = async (req, res) => {
  try {
    let { id } = req.params;

    // Form data
    const { title, description, rent, city, landMark, category } = req.body;
    console.log("Received form data:", { title, description, rent, city, landMark, category });

    // Find existing listing
    let existingListing = await Listing.findById(id);
    if (!existingListing) {
      return res.status(404).json({ message: "Listing not found" });
    }

    // Images (update only if new provided)
    let image1 = req.files?.image1
      ? await uploadOnCloudinary(req.files.image1[0].path)
      : existingListing.image1;

    let image2 = req.files?.image2
      ? await uploadOnCloudinary(req.files.image2[0].path)
      : existingListing.image2;

    let image3 = req.files?.image3
      ? await uploadOnCloudinary(req.files.image3[0].path)
      : existingListing.image3;

    // Update listing
    const listing = await Listing.findByIdAndUpdate(
      id,
      {
        title,
        description,
        rent,
        city,
        landMark,
        category,
        image1,
        image2,
        image3,
      },
      { new: true }
    );

    console.log("Listing updated:", listing);

    return res.status(200).json({ success: true, listing });
  } catch (error) {
    console.error("Update listing error:", error);
    res.status(500).json({ message: "Error while updating listing" });
  }
};


export const deleteListing = async (req, res) => {
  try {
    let { id } = req.params;

    // Delete listing
    let listing = await Listing.findByIdAndDelete(id);

    // Update user - remove listing reference
    let user = await User.findByIdAndUpdate(
      listing.host,
      { $pull: { listing: listing._id } },
      { new: true }
    );

    if (!user) {
      return res.status(404).json({ message: "User is not found" });
    }

    return res.status(201).json({ message: "Listing deleted" });
  } catch (error) {
    return res
      .status(500)
      .json({ message: `DeleteListing Error ${error}` });
  }
};
