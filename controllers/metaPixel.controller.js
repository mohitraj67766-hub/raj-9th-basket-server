// controllers/metaPixel.controller.js
const MetaPixel = require("../models/metaPixel.model");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

// GET
const getMetaPixel = async (req, res, next) => {
  try {
    let pixel = await MetaPixel.findOne({});
    if (!pixel) {
      pixel = { pixelCode: "" };
    }

    res.status(200).json(
      new ApiResponse(200, "Meta Pixel fetched", pixel)
    );
  } catch (err) {
    next(err);
  }
};

// POST
const saveMetaPixel = async (req, res, next) => {
  try {
    const { pixelCode } = req.body;
    
    console.log('Saving Meta Pixel...');

    const updatedPixel = await MetaPixel.findOneAndUpdate(
      {},
      {
        pixelCode: pixelCode || "",
      },
      { upsert: true, new: true }
    );

    console.log('✅ Meta Pixel saved successfully');

    return res.status(200).json(
      new ApiResponse(200, "Meta Pixel saved successfully", updatedPixel)
    );
  } catch (err) {
    console.error('❌ Error saving Meta Pixel:', err.message);
    next(err);
  }
};

module.exports = { getMetaPixel, saveMetaPixel };