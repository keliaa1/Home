const express = require('express');
const router = express.Router();
const Folder = require('../models/Folder');

// Get all folders
router.get('/', async (req, res) => {
  try {
    const folders = await Folder.find().sort({ createdAt: -1 });
    res.json(folders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Create a folder
router.post('/', async (req, res) => {
  try {
    const folder = new Folder({ name: req.body.name });
    const savedFolder = await folder.save();
    res.status(201).json(savedFolder);
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
});

module.exports = router;
