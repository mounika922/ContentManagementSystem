const express = require("express");

const router = express.Router();

const {
  createContent,
  getContents,
  updateContent,
  deleteContent,
} = require("../controllers/contentController");

router.post("/", createContent);
router.get("/", getContents);
router.put("/:id", updateContent);
router.delete("/:id", deleteContent);

module.exports = router;