const express = require("express");
const multer = require("multer");
const router = express.Router();
const BookController = require("../controllers/book.controller");

// cấu hình nơi lưu ảnh
const storage = multer.diskStorage({
  destination: function (req, file, cb) {
    cb(null, "app/uploads/");
  },
  filename: function (req, file, cb) {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

router.route("/").get(BookController.findAll).post(upload.single("image"), BookController.create).delete(BookController.deleteAll);

router.route("/:id").get(BookController.findOne).put(BookController.update).delete(BookController.delete);

module.exports = router;
