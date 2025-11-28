const Order = require("../models/Order");
const Product = require("../models/Product");
const Customer = require("../models/Customer");

exports.createOrder = async (req, res) => {
  try {
    console.log("👉 Đang nhận yêu cầu tạo đơn:", req.body); // Dòng này sẽ hiện trong Terminal để debug

    const { CustomerId, ProductId, quantity, total } = req.body;

    // Kiểm tra ID có thật không
    const customer = await Customer.findByPk(CustomerId);
    if (!customer) {
        console.log("❌ Không tìm thấy khách ID:", CustomerId);
        return res.status(404).json({ error: `Không có khách hàng ID ${CustomerId}` });
    }

    const product = await Product.findByPk(ProductId);
    if (!product) {
        console.log("❌ Không tìm thấy SP ID:", ProductId);
        return res.status(404).json({ error: `Không có sản phẩm ID ${ProductId}` });
    }

    const order = await Order.create({ CustomerId, ProductId, quantity, total });
    res.status(201).json(order);

  } catch (err) {
    console.error("Lỗi Server:", err);
    res.status(500).json({ error: err.message });
  }
};

exports.getOrders = async (req, res) => {
  const orders = await Order.findAll();
  res.json(orders);
};

exports.deleteOrder = async (req, res) => {
  await Order.destroy({ where: { id: req.params.id } });
  res.json({ message: "Xóa thành công" });
};