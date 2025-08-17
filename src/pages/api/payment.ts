import Razorpay from "razorpay";

export default async function handler(req, res) {
  if (req.method === "POST") {
    const razorpay = new Razorpay({
      key_id: process.env.RAZORPAY_KEY_ID,
      key_secret: process.env.RAZORPAY_KEY_SECRET,
    });

    const order = await razorpay.orders.create({
      amount: 100 * 100, // ₹100 in paise
      currency: "INR",
      payment_capture: 1,
    });

    res.status(200).json(order);
  } else {
    res.status(405).json({ error: "Method not allowed" });
  }
}
