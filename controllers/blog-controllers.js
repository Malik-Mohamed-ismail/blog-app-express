// # Blog Controllers.js
// Handle incoming requests and responses related to blog posts
// e.g., rendering views, sending JSON responses

import * as BlogService from "../services/blog-services.js";

// [GET] blog creation page
export const createBlogPage = (req, res, next) => {
  const data = {
    title: "Create Blog",
  };
  res.render("pages/create", data);
};

// [POST] create a new blog post
export const createBlog = async (req, res, next) => {
  try {
    const blogData = req.body;
    const image = req.files?.image ? req.files.image[0].filename : undefined;
    const fileName = req.files?.fileName
      ? req.files.fileName[0].filename
      : undefined;

    blogData.createdBy = req.user._id;
    blogData.published = true;
    if (image) {
      blogData.image = image;
    }
    if (fileName) {
      blogData.fileName = fileName;
    }
    console.log(blogData);
    const result = await BlogService.createBlog(blogData);
    res.status(result.status).json(result);
  } catch (error) {
    next(error);
  }
};

// // home page controller
// export const homePage = (req, res, next) => {
//   const data = {
//     title: "home page",
//   };
//   res.render("index", data);
// };

// get all blogs
export const homePage = async (req, res, next) => {
  try {
    const result = await BlogService.getAllBlogs();
    res.status(result.status).render("index", {
      blogs: result.data,
      title: "Home", // Add this line
    });
  } catch (error) {
    next(error);
  }
};

// blog details page controller
export const blogDetails = async (req, res, next) => {
  try {
    const blogId = req.params.fileName;
    const result = await BlogService.getBlogById(blogId);
    res.status(result.status).render("pages/blog", {
      blog: result.data,
      title: result.data.title,
    });
  } catch (error) {
    next(error);
  }
};

// download file controller
export const downloadFile = (req, res, next) => {
  try {
    const filename = req.params.fileName;
    const result = BlogService.downloadFile(filename);
    res.status(result.status).download(result.data, filename);
  } catch (error) {
    next(error);
  }
};

// read pdf file controller
export const readPdfFile = (req, res, next) => {
  try {
    const filename = req.params.fileName;
    const result = BlogService.readPdfFile(filename);
    res.status(result.status).render("pages/read-pdf", {
      filePath: `/uploads/${filename}`,
      title: "Read PDF",
    });
  } catch (error) {
    next(error);
  }
};

// search-bar functionality
export const searchBlogs = async (req, res, next) => {
  try {
    const query = req.query.q;
    console.log("Search query received:", query); // 👀 Debug log

    if (!query) {
      return res.redirect("/home");
    }

    const result = await BlogService.searchBlogs(query);
    console.log("Search results count:", result.data.length); // 👀 Debug log

    res.status(result.status).render("index", {
      blogs: result.data,
      title: `Search Results for "${query}"`,
    });
  } catch (error) {
    next(error);
  }
};

// Load More functionality
export const loadMoreBlogs = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 2;

    const result = await BlogService.loadMoreBlogs(page, limit);

    // render in home page
    res.status(result.status).render("index", {
      blogs: result.data,
      title: "Home",
    });
  } catch (error) {
    next(error);
  }
};

// admin dashboard controller
export const adminDashboard = async (req, res, next) => {
  try {
    const result = await BlogService.AdminPageGetAllBlogs();
    res.status(result.status).render("pages/admin", {
      blogs: result.data,
      title: "Admin Dashboard",
    });
  } catch (error) {
    next(error);
  }
};

// get update a blog post by id
export const getUpdateBlogById = async (req, res, next) => {
  try {
    const blogId = req.params.id;
    const result = await BlogService.getUpdateBlogById(blogId);
    res.status(result.status).render("pages/update", {
      blog: result.data,
      title: "Update Blog",
    });
  } catch (error) {
    next(error);
  }
};

// update blog controller
export const updateBlog = async (req, res, next) => {
  try {
    const blogId = req.params.id;
    const updateData = req.body;

    // Handle file uploads, if any
    if (req.files?.image) {
      updateData.image = req.files.image[0].filename;
    }
    if (req.files?.fileName) {
      updateData.fileName = req.files.fileName[0].filename;
    }

    const result = await BlogService.updateBlog(blogId, updateData);
    if (result.status === 200) {
      req.flash("success", "Blog updated successfully");
    } else {
      req.flash("error", "Failed to update blog");
    }
    res.status(result.status).redirect("/admin/blogs");
  } catch (error) {
    next(error);
  }
};

// delete blog controller
export const deleteBlog = async (req, res, next) => {
  try {
    const blogId = req.params.id;
    const result = await BlogService.deleteBlog(blogId);
    if (result.status === 200) {
      req.flash("success", "Blog deleted successfully");
    } else {
      req.flash("error", "Failed to delete blog");
    }
    res.status(result.status).redirect("/admin/blogs");
  } catch (error) {
    next(error);
  }
};
