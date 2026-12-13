const AdminUser = require("../models/adminUser.model");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");
const jwt = require("jsonwebtoken");

/**
 * =========================
 * LOGIN ADMIN (JWT)
 * =========================
 */
const loginAdmin = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return next(new ApiError("Username and password are required", 400));
    }

    let admin = await AdminUser.findOne();

    // If admin does not exist, create default
    if (!admin) {
      admin = new AdminUser({
        username,
        password, // plain text (as requested)
      });
      await admin.save();
    }

    // Plain text check
    if (admin.username !== username || admin.password !== password) {
      return next(new ApiError("Invalid username or password", 401));
    }

    const token = jwt.sign(
      { adminId: admin._id },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRE || "7d" }
    );

    res
      .cookie("token", token, {
        httpOnly: true,
        secure: true,     // true for production
        sameSite: "none", // needed for cross-site (Vercel)
      })
      .status(200)
      .json(new ApiResponse(200, "Login successful"));
  } catch (err) {
    next(err);
  }
};

/**
 * =========================
 * GET ADMIN USER (PROTECTED)
 * Used by UserSettings.jsx
 * =========================
 */
const getAdminUser = async (req, res, next) => {
  try {
    let admin = await AdminUser.findOne();

    // Create default admin if not exists
    if (!admin) {
      admin = new AdminUser({
        username: "admin",
        password: "admin123",
      });
      await admin.save();
    }

    res.status(200).json(
      new ApiResponse(200, "Admin fetched successfully", {
        username: admin.username,
        password: admin.password, // REQUIRED for UserSettings
      })
    );
  } catch (err) {
    next(err);
  }
};

/**
 * =========================
 * UPDATE ADMIN USER (PROTECTED)
 * Used by UserSettings.jsx
 * =========================
 */
const updateAdminUser = async (req, res, next) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return next(new ApiError("Username and password are required", 400));
    }

    let admin = await AdminUser.findOne();

    if (!admin) {
      admin = new AdminUser({ username, password });
    } else {
      admin.username = username;
      admin.password = password; // plain text
    }

    await admin.save();

    res.status(200).json(
      new ApiResponse(200, "Admin credentials updated successfully", {
        username: admin.username,
        password: admin.password,
      })
    );
  } catch (err) {
    next(err);
  }
};

/**
 * =========================
 * LOGOUT ADMIN
 * =========================
 */
const logoutAdmin = (req, res) => {
  res
    .clearCookie("token", {
      httpOnly: true,
      secure: true,
      sameSite: "none",
    })
    .status(200)
    .json(new ApiResponse(200, "Logged out successfully"));
};

module.exports = {
  loginAdmin,
  getAdminUser,
  updateAdminUser,
  logoutAdmin,
};
