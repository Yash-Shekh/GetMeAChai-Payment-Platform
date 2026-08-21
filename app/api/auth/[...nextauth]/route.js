import NextAuth from "next-auth"
import GithubProvider from "next-auth/providers/github"
import User from "@/models/User";
import connectDB from "@/db/connectDB";
import mongoose from "mongoose";
import Payment from "@/models/Payment";

export const authOptions = {
  secret: process.env.NEXTAUTH_SECRET,
  providers: [
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
      issuer: "https://github.com/login/oauth",
    }),
  ],

  callbacks: {
    async signIn({ user, account, profile, email, credentials }) {
      if (account.provider == "github")
        // connect to the database
        // const client = await mongoose.connect("mongodb://localhost:27017/chai");
        await connectDB();
      // check if the user already exists in the database
      const currentUser = await User.findOne({ email: user.email });
      if (!currentUser) {
        const username = user.email ? user.email.split("@")[0] : user.name || "githubUser";

        const newUser = await User.create({
          email: user.email,
          username: username,
          name: user.name || username,   // <-- add this
        });

        await newUser.save();
        user.name = newUser.username;
      } else {
        user.name = currentUser.name;
      }
      return true;
    },

    async session({ session, user, token }) {

      await connectDB();
      const dbUser = await User.findOne({ email: session.user.email });
      console.log(dbUser);
      if (dbUser) {
        session.user.id = dbUser._id.toString();
        session.user.name = dbUser.name;
        session.user.username = dbUser.username;
      }

      if (!dbUser) {
        return null
      }

      if (!session) {
        redirect("/login")
      } else {
        return session;
      }

    },
  }
}

const handler = NextAuth(authOptions)
export { handler as GET, handler as POST }
