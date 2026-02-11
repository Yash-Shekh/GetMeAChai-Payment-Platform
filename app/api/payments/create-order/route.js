import Razorpay from "razorpay";
import { NextResponse } from "next/server";
import connectDB from "@/db/connectDB";
import Payment from "@/models/Payment";

const razorpay = new Razorpay({
  key_id: process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID,
  key_secret: process.env.RAZORPAY_KEY_SECRET,
});

export async function POST(req) {
  await connectDB();
  try {
    // const body = await req.json();
    // const { amount } = body;

    const body = await req.json();
    const { amount, name, message, to_user } = body;

    if (!amount || Number(amount) <= 0) {
      return NextResponse.json(
        { error: "Amount is required" },
        { status: 400 }
      );
    }

    const order = await razorpay.orders.create({
      amount: Number(amount) * 100, // VERY IMPORTANT
      currency: "INR",
      receipt: `receipt_${Date.now()}`,
    });

    await Payment.create({
      name,
      message,
      amount,
      orderId: order.id,
      to_user,
      done: false,
    });

    return NextResponse.json(order);
  } catch (err) {
    console.error("CREATE ORDER ERROR:", err);
    return NextResponse.json(
      { error: "Failed to create order" },
      { status: 500 }
    );
  }
}




