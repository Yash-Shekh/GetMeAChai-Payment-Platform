"use server"
import Razorpay from "razorpay"
import Payment from "@/models/Payment"
import connectDB from "@/db/connectDB"
import User from "@/models/User"
import { use } from "react"
// import Email from "next-auth/providers/email"

export const initiate = async ({ amount, to_username, paymentform }) => {
  await connectDB()

  //fetch the secret of the user who is getting the payment
  const user = await User.findOne({ username: to_username }).lean();
  const secret = user.razorpaysecret

  const instance = new Razorpay({
    key_id: user.razorpayid,
    key_secret: secret
  })

  // Razorpay expects amount in paise (multiply by 100)
  const options = {
    amount: Number.parseInt(amount) * 100,
    currency: "INR"
  };

  let order = await instance.orders.create(options);

  // create payment object which shows a pending payment in the database
  await Payment.create({
    orderId: order.id,
    amount: amount,
    to_user: to_username,
    name: paymentform.name,
    message: paymentform.message,
    status: "pending" // track payment status
  })

  return order;
}

export const fetchuser = async (username) => {
  await connectDB()
  console.log("Fetching user:", username)
  const u = await User.findOne({ username })
  if (!u) {
    console.log("User not found:", username)
    throw new Error("Username not found")
  } else {
    let user = u.toObject({ flattenObjectIds: true })
    return user
  }
}

export const fetchPayments = async (username) => {
  await connectDB();

  // Find all payment sorted by decreasing order of payment
  const payments = await Payment
    .find({ to_user: username, done: true }).lean()
    .sort({ amount: -1 })
    .limit(10);

  // console.log("DB PAYMENTS:", payments); // must log ARRAY
  return payments;
}

export const updateProfile = async (data, oldusername) => {
  await connectDB()
  // let nData = Object.fromEntries(data)
  const nData =
    data instanceof FormData
      ? Object.fromEntries(data.entries())
      : data

  // if the username is being updated, check if username is available
  if (oldusername !== nData.username) {
    let u = await User.findOne({ username: nData.username })
    if (u) {
      throw new Error("Username is already taken")
    }

    // await User.updateOne({ email: nData.email }, nData)
    // Now update all the usernames in the User table
    await Payment.updateMany(
      { to_user: oldusername },
      { $set: { to_user: nData.username } })
  }


  // ! whitelist fileds (critcal)
  const updateData = {
    name: nData.name,
    email: nData.email,
    username: nData.username,
    profilepic: nData.profilepic,
    coverpic: nData.coverpic,
    razorpayid: nData.razorpayid,
    razorpaysecret: nData.razorpaysecret,
    updatedAt: new Date(),
  }

  await User.updateOne(
    { username: oldusername },
    { $set: updateData }
  )
  
  return true
}