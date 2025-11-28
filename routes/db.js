// File: routes/db.js
const express = require("express");
const router = express.Router();
const multer = require("multer");
const fs = require("fs");
const sequelize = require("../config/db");

// Cấu hình lưu file tạm
const upload = multer({ dest: "uploads/" });

// Đường dẫn chính xác là: /import
router.post("/import", upload.single("file"), async (req, res) => {
  try {
    if (!req.file) return res.status(400).json({ error: "Chưa chọn file!" });

    const sqlQueries = fs.readFileSync(req.file.path, "utf8");
    
    // Tắt kiểm tra khóa ngoại
    await sequelize.query("SET FOREIGN_KEY_CHECKS = 0");

    const queries = sqlQueries.split(";").filter((query) => query.trim() !== "");
    
    for (const query of queries) {
        if(query.trim().length > 0) {
            try { await sequelize.query(query); } catch(e) { console.log("Bỏ qua lỗi nhỏ:", e.message); }
        }
    }

    // Bật lại khóa ngoại
    await sequelize.query("SET FOREIGN_KEY_CHECKS = 1");
    fs.unlinkSync(req.file.path); // Xóa file tạm

    res.json({ message: "Nạp dữ liệu thành công!" });

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: error.message });
  }
});

module.exports = router;