// # Blog Services.js

// handle all logic related to blog posts
// e.g., create, read, update, delete blog posts
import Blog from "../models/blogModel.js";
import path, { dirname } from "path";
import fs from "fs";
import { fileURLToPath } from "url";

// Replicate __dirname functionality in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// create a new blog post
export const createBlog = async (BlogData) => {
  try {
    const newBlog = new Blog(BlogData);
    await newBlog.save();
    return { status: 201, data: newBlog };
  } catch (error) {
    // Prevent image upload or removal if error occurs
    // If you have image upload logic, ensure it is not called here
    // Example: if (BlogData.image) { /* do not upload or remove image */ }
    if (BlogData.image && BlogData.image !== "default-blog.jpg") {
      const imagePath = path.join(__dirname, "..", BlogData.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    error.status = 500;
    throw error;
  }
};

// get all blog posts
export const getAllBlogs = async () => {
  try {
    const blogs = await Blog.find()
      .populate("createdBy", "username email imageProfile") // populate createdBy with username and email
      .sort({ createdAt: -1 }); // sort by creation date descending
    return { status: 200, data: blogs };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// get a blog blog by id
export const getBlogById = async (fileName) => {
  try {
    const blog = await Blog.findOne({ fileName: fileName }).populate(
      "createdBy",
      "username email imageProfile"
    );
    if (!blog) {
      const error = new Error("Blog not found");
      error.status = 404;
      throw error;
    }
    return { status: 200, data: blog };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// download file by filename
export const downloadFile = (filename) => {
  try {
    const filePath = path.join(__dirname, "..", "uploads", filename);
    if (fs.existsSync(filePath)) {
      return { status: 200, data: filePath };
    } else {
      const error = new Error("File not found");
      error.status = 404;
      throw error;
    }
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// read pdf file
export const readPdfFile = (filename) => {
  try {
    const filePath = path.join(__dirname, "..", "uploads", filename);
    if (fs.existsSync(filePath)) {
      return { status: 200, data: filePath };
    } else {
      const error = new Error("File not found");
      error.status = 404;
      throw error;
    }
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// search-bar functionality
export const searchBlogs = async (query) => {
  try {
    if (!query || !query.trim()) {
      return { status: 200, data: [] };
    }

    const searchRegex = new RegExp(query.trim(), "i");

    const blogs = await Blog.find({
      $or: [
        { title: searchRegex },
        { content: searchRegex },
        { type: searchRegex },
      ],
    })
      .populate("createdBy", "username email imageProfile")
      .sort({ createdAt: -1 });

    return { status: 200, data: blogs };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// Load More button functionality
export const loadMoreBlogs = async (page, limit) => {
  try {
    const skip = (page - 1) * limit;
    const blogs = await Blog.find()
      .populate("createdBy", "username email imageProfile")
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    return { status: 200, data: blogs };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// admin
export const AdminPageGetAllBlogs = async () => {
  try {
    const blogs = await Blog.find()
      .populate("createdBy", "username email imageProfile")
      .sort({ createdAt: -1 });
    return { status: 200, data: blogs };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// get update a blog post by id
export const getUpdateBlogById = async (id) => {
  try {
    const blog = await Blog.findById(id);
    if (!blog) {
      const error = new Error("Blog not found");
      error.status = 404;
      throw error;
    }
    return { status: 200, data: blog };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// update a blog post
export const updateBlog = async (id, updateData) => {
  try {
    const blog = await Blog.findById(id);
    if (!blog) {
      const error = new Error("Blog not found");
      error.status = 404;
      throw error;
    }
    await Blog.findByIdAndUpdate(id, updateData, { new: true });
    return { status: 200, data: blog };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};

// delete a blog post
export const deleteBlog = async (id) => {
  try {
    const blog = await Blog.findById(id);
    if (!blog) {
      const error = new Error("Blog not found");
      error.status = 404;
      throw error;
    }

    // Delete associated files from the filesystem
    if (blog.image && blog.image !== "default-blog.jpg") {
      const imagePath = path.join(__dirname, "..", "uploads", blog.image);
      if (fs.existsSync(imagePath)) {
        fs.unlinkSync(imagePath);
      }
    }
    if (blog.fileName) {
      const filePath = path.join(__dirname, "..", "uploads", blog.fileName);
      if (fs.existsSync(filePath)) {
        fs.unlinkSync(filePath);
      }
    }
    await Blog.findByIdAndDelete(id);
    return { status: 200, data: blog };
  } catch (error) {
    error.status = 500;
    throw error;
  }
};
