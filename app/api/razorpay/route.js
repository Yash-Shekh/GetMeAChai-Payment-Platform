import { NextResponse } from "next/server";
import { validatePaymentVerification } from "razorpay/dist/utils/razorpay-utils";
import Payment from "@/models/Payment";
import connectDB from "@/db/connectDB";
import User from "@/models/User";
// import { u } from "react-router/dist/development/index-react-server-client-gGyf-7Xp";

export async function POST(req) {
    await connectDB();

    let body = await req.formData();
    body = Object.fromEntries(body);

    // check if the Paymentmack order id is present on the server or not
    const payment = await Payment.findOne({
        orderId: body.razorpay_order_id
    });


    if (!payment) {
        return NextResponse.json(
            { success: false, message: "order id not found" },
            { status: 400 }
        );
    }

    //fetch the secret of the user who is getting the payment
    const user = await User.findOne({ username: payment.to_user });
    const secret = user.razorpaysecret

    // verify the payment is done or not
    const isValid = validatePaymentVerification(
        {
            order_id: body.razorpay_order_id,
            payment_id: body.razorpay_payment_id,
        },
        body.razorpay_signature,
        secret
    );

    // update the payment status
    if (isValid) {
        const updatedPayment = await
            Payment.findOneAndUpdate(
                { orderId: body.razorpay_order_id },
                { done: true },
                { new: true },
                // console.log("PAYMENT FOUND:", updatedPayment),
                // console.log("REDIRECT USER:", updatedPayment?.to_user)

            );

        return NextResponse.redirect(`${process.env.NEXT_PUBLIC_URL}/${updatedPayment.to_user}?paymentdone=true`);
    } else {
        return NextResponse.json(
            { success: false, message: "Payment verification failed" },
            { status: 400 }
        );
    }

}



