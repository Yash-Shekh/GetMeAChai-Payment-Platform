"use client"
import React, { useState } from 'react'
import Script from 'next/script'
import { fetchuser, fetchPayments, initiate } from '@/actions/useractions'
import { useSession } from 'next-auth/react'
import { useEffect } from 'react'
import { validatePaymentVerification } from 'razorpay/dist/utils/razorpay-utils'




const PaymentPage = ({ params }) => {

    const { username } = React.use(params);
    const { data: session } = useSession()
    const [paymentform, setPaymentform] = useState({})
    const [currentuser, setcurrentuser] = useState({})
    const [payments, setpayments] = useState([])


    useEffect(() => {
        getData()
    }, [])


    const handleChange = (e) => {
        setPaymentform({ ...paymentform, [e.target.name]: e.target.value })
    }

    const getData = async () => {
        const res = await fetchuser(username)
        setcurrentuser(res)
        const data = await fetchPayments(username);
        console.log(res, data)
        // console.log("FRONTEND PAYMENTS:", data);

        setpayments(Array.isArray(data) ? data : []);
    }

    // // ✅ unwrap the params Promise

    const pay = async (amount) => {
        // get the order ID
        // let a = await initiate({ amount, userId: session.user?.id, paymentform })
        if (!amount || amount <= 0) {
            alert("Enter a valid amount");
            return;
        }

        // 1️⃣ Create order from backend
        const res = await fetch("/api/payments/create-order", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                amount,
                name: paymentform.name,
                message: paymentform.message,
                to_user: session.user?.username
            }),
        });


        const order = await res.json();

        if (!order.id) {
            alert("Order creation failed");
            return;
        }

        var options = {
            "key": currentuser.razorpayid, // Enter the Key ID generated from the Dashboard
            "amount": amount, // Amount is in currency subunits. 
            "currency": "INR",
            "name": "Get Me A Chai", //your business name
            "description": "Test Transaction",
            "image": "https://example.com/your_logo",
            "order_id": order.id, // This is a sample Order ID. Pass the `id` obtained in the response of Step 1
            "callback_url": `${process.env.NEXT_PUBLIC_URL}/api/razorpay`,
            "prefill": { //We recommend using the prefill parameter to auto-fill customer's contact information especially their phone number
                "name": "Gaurav Kumar", //your customer's name
                "email": "gaurav.kumar@example.com",
                "contact": "+919876543210" //Provide the customer's phone number for better conversion rates 
            },
            "notes": {
                "address": "Razorpay Corporate Office"
            },
            "theme": {
                "color": "#3399cc"
            }
        }

        var rzp1 = new window.Razorpay(options);
        rzp1.open();

    }






    return (
        <>
            <Script src="https://checkout.razorpay.com/v1/checkout.js"></Script>


            {/* <div className="md:min-h-[90vh] text-white relative">
                <img src={currentuser.coverpic} alt="" className="w-full" />
                <div className="absolute top-[10%] left-[35%] md:top-[43%] md:left-[44%]">
                    <img
                        src={currentuser.profilepic}
                        alt=""
                        className="w-30 md:w-40 rounded-full border-2 border-gray-500"
                    />
                </div>
                <div className="flex flex-col items-center bg-[#121212] text-slate-400 font-semibold py-10 text-sm md:text-base">
                    <h1 className="text-xl md:text-2xl font-semibold text-white mt-10 mb-3">@{username}</h1>
                    <p>let's help {username} continue their work</p>
                    <p> 82 Post • {payments.length} Payment • {payments.reduce((total, p) => total + p.amount, 0)}.RS / Raised</p>
                    <div className="flex flex-col gap-4 m-4">
                        <button className="bg-gray-500 text-white px-5 py-2 rounded-xl font-semibold">Join for fee</button>
                        <button className="bg-gray-500 text-white px-5 py-2 rounded-xl font-semibold">See Membership Options</button>
                    </div>
                </div>
            </div> */}
            <div className="md:min-h-screen text-white bg-[#121212]">
                {/* Cover Image */}
                <div className="relative w-full ">
                    <img
                        src={currentuser.coverpic}
                        alt="cover"
                        className="w-full h-30 md:h-full object-cover"
                    />
                    {/* Profile Picture */}
                    <div className="absolute left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                        <img
                            src={currentuser.profilepic}
                            alt="profile"
                            className="w-30 md:w-35 rounded-full border-2 border-gray-500"
                        />
                    </div>
                </div>

                {/* User Info Section */}
                <div className="flex flex-col items-center bg-[#121212] text-slate-400 font-semibold py-10 text-sm md:text-base">
                    <h1 className="text-xl md:text-2xl font-semibold text-white mt-10 mb-3">@{username}</h1>
                    <p>let's help {username} continue their work</p>
                    <p>
                        82 Post • {payments.length} Payment • {payments.reduce((total, p) => total + p.amount, 0)} RS / Raised
                    </p>
                    <div className="flex flex-col gap-4 m-4">
                        <button className="bg-gray-500 text-white px-5 py-2 rounded-xl font-semibold">
                            Join for fee
                        </button>
                        <button className="bg-gray-500 text-white px-5 py-2 rounded-xl font-semibold">
                            See Membership Options
                        </button>
                    </div>
                </div>
            </div>
            <hr className="bg-gray-900 h-1" />
            <div className="min-h-screen text-white relative grid md:grid-cols-2" >

                {/* payment box for user */}
                <section className="w-full px-10 md:px-25 p-6 bg-[#121212] shadow-lg border-b-2 border-b-gray-900 md:border-r-2 md:border-r-gray-900 flex flex-col justify-center" >
                    {/* Header */}
                    <h2 className="text-2xl font-bold text-white mb-6">Payment Details</h2>

                    <div className="mb-6">
                        <label className="block text-slate-300 text-sm mb-2">Enter Name</label>
                        <input
                            type="text"
                            name='name'
                            onChange={handleChange}
                            value={paymentform.name || ""}
                            placeholder="Enter your name"
                            className="w-full px-4 py-2 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    <div className="mb-6">
                        <label className="block text-slate-300 text-sm mb-2">Enter Message</label>
                        <input
                            type="text"
                            name='message'
                            onChange={handleChange}
                            value={paymentform.message || ""}
                            placeholder="Enter your message here..."
                            className="w-full px-4 py-2 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>
                    {/* Amount Input */}
                    <div className="mb-6">
                        <label className="block text-slate-300 text-sm mb-2">Enter Amount</label>
                        <input
                            type="number"
                            name='amount'
                            onChange={handleChange}
                            value={paymentform.amount || ""}
                            placeholder="₹0.00"
                            className="w-full px-4 py-2 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        />
                    </div>

                    {/* Quick Payment Options */}
                    <div className="mb-6">
                        <p className="text-slate-300 text-sm mb-2">Quick Options</p>
                        <div className="flex gap-3">
                            <button
                                onClick={() => { pay(10) }}
                                className="flex-1 py-2 bg-slate-800 hover:bg-indigo-600 text-white font-semibold rounded-md border border-slate-700 transition">
                                ₹10
                            </button>
                            <button
                                onClick={() => { pay(50) }}
                                className="flex-1 py-2 bg-slate-800 hover:bg-indigo-600 text-white font-semibold rounded-md border border-slate-700 transition">
                                ₹50
                            </button>
                            <button
                                onClick={() => { pay(100) }}
                                className="flex-1 py-2 bg-slate-800 hover:bg-indigo-600 text-white font-semibold rounded-md border border-slate-700 transition">
                                ₹100
                            </button>
                        </div>
                    </div>


                    {/* Pay Button */}
                    <button
                        onClick={() => pay(Number(paymentform.amount))}
                        className="w-full py-3 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold rounded-md transition disabled:bg-red-500"
                        disabled={paymentform.name?.length < 3 || paymentform.message?.length < 5}>
                        Pay Now
                    </button>
                </section>

                {/* list of all the supporters (leader-board) */}
                <section className="w-full p-6 bg-[#121212] shadow-lg flex flex-col justify-center">
                    <h2 className="text-2xl font-bold text-white mb-4 text-center">Supporters Leaderboard</h2>

                    <ul className="space-y-4">
                        {payments.length === 0 ? <li className="text-red-500 text-center text-2xl">No payments yet</li> : ""}
                        {payments
                            .sort((a, b) => b.amount - a.amount) // sort descending by amount
                            .slice(0, 10) // take top 10
                            .map((p, i) => (
                                <li
                                    key={p._id || i}
                                    className="flex items-center gap-4 bg-slate-800 p-4 rounded-lg"
                                >
                                    <span className="bg-yellow-500 text-black font-bold px-3 py-1 rounded-full">
                                        #{i + 1}
                                    </span>

                                    <div>
                                        <p className="text-white font-semibold">
                                            {p.name || "Anonymous"}
                                        </p>
                                        <p className="text-slate-400 text-sm">
                                            {p.message || "No message"}
                                        </p>
                                    </div>

                                    <div className="ml-auto text-white font-bold">
                                        {p.amount} . RS
                                    </div>
                                </li>
                            ))}
                    </ul>
                </section >
            </div>
        </>
    )
}

export default PaymentPage
