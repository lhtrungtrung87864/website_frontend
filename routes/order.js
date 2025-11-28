const express = require("express");
const router = express.Router();

// Import đúng 3 hàm đã viết trong controller
const { createOrder, getOrders, deleteOrder } = require("../controllers/orderController");

// Nếu bạn muốn tắt bảo mật để test cho dễ thì comment dòng dưới lại
// const { authenticate } = require("../middlewares/authMiddleware");

// --- ĐỊNH NGHĨA ROUTE ---

// 1. Xem danh sách đơn hàng
// (Tạm bỏ authenticate để test cho mượt, sau này mở lại sau)
router.get("/", getOrders); 

// 2. Tạo đơn hàng mới
router.post("/", createOrder);

// 3. Xóa đơn hàng (Cần cái này để nút Xóa trên web chạy được)
router.delete("/:id", deleteOrder);

module.exports = router;