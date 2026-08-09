const express = require("express");
const multer = require("multer");
const router = express.Router();
const readerController = require("../controllers/reader.controller");
const verifyToken = require("../middlewares/auth.middleware");

const avatarStorage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "app/uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const uploadAvatar = multer({
  storage: avatarStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // NFR-05: tối đa 5MB
  fileFilter: function (req, file, cb) {
    const isValidType = ["image/jpeg", "image/png"].includes(file.mimetype);
    cb(isValidType ? null : new Error("Only JPG/PNG images are allowed"), isValidType);
  },
});

// Public routes
router.route("/login").post(readerController.login);
router.route("/check").get(readerController.findUsername);
router.route("/").post(readerController.create);

// Protected routes
router.route("/").get(verifyToken, readerController.findAll).delete(verifyToken, readerController.deleteAll);

router.post("/upload", verifyToken, uploadAvatar.single("avatar"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ filename: req.file.filename });
});

router.route("/:id").get(verifyToken, readerController.findOne).put(verifyToken, readerController.update).delete(verifyToken, readerController.delete);

module.exports = router;
