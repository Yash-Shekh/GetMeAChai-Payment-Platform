// "use client"
import React from "react";
import PaymentPage from "@/component/PaymentPage";
import { notFound } from 'next/navigation'
import connectDB from "@/db/connectDB";
import User from "@/models/User";

const Username = async ({ params }) => {
  //  if the username is not present in the database, show a 404 page
  const { username } = await params;
  const checkUser = async () => {
    await connectDB();
    let u = await User.findOne({ username });
    if (!u) {
      return notFound();
    }
  }
  await checkUser()

  return (
    <>
      <PaymentPage params={params} />
    </>
  );

};

export default Username;





