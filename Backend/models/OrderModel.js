const mongoose = require("mongoose");
const orderSchema = new mongoose.Schema({
  customerName: {
    type: String,
    require: true,
  },
  phone: {
    type: Number,
    require: true,
  },
  address: {
    type: String,
    require: true,
  },
  products: [
    {
      name: String,
      price: Number,
      quantity: Number,
    },
  ],
  totalAmount: {
    type: Number,
    required: true,
  },

  status: {
    type: String,
    default: "Pending",
  },
});
const orderModel=mongoose.model("order",orderSchema)
module.exports=orderModel

