import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (

    <main>
      <div className="min-h-[92.5vh] text-white flex flex-col gap-4 justify-start items-center pt-40">
        <div className="flex items-center justify-center">
          <div className="text-[40px] md:text-7xl font-bold mt-16">Get Me A Chai</div>
          <span>
            <Image
              src="/tea.gif"
              alt="Tea"
              width={80}
              height={80}
              className="mt-10 md:mt-16 "
            />
          </span>
        </div>

        <p className="font-semibold text-lg w-100 md:w-full text-center px-5 md:px-0">A Crowdfunding platform for creaters. Get funded by your fans and followers. Start Now!</p>
        <div className="flex gap-4 font-bold text-lg my-5">
          <Link href={"/login"}>
            <button
              type="button"
              className="text-white bg-linear-to-r from-blue-500
         via-blue-600 to-blue-700 hover:bg-linear-to-br 
         focus:ring-4 focus:outline-none focus:ring-blue-300 
         dark:focus:ring-blue-800 font-medium rounded-base 
         px-4 py-2.5 text-center leading-5 rounded-xl">Start Here</button>
          </Link>

          <Link href={"/about"}>
            <button
              type="button"
              className="text-white bg-linear-to-r from-blue-500
         via-blue-600 to-blue-700 hover:bg-linear-to-br 
         focus:ring-4 focus:outline-none focus:ring-blue-300 
         dark:focus:ring-blue-800 font-medium rounded-base 
         px-4 py-2.5 text-center leading-5 rounded-xl">Read More</button>
          </Link>
        </div>
      </div>
      <hr className="bg-gray-900 h-1" />

      <div className="min-h-screen  flex flex-col items-center">
        <div className="py-5 flex flex-col gap-4 text-white">
          <h1 className="text-center font-bold text-2xl md:text-3xl">Your Fans can Buy you a Chai</h1>
          <div className="flex justify-around items-center  w-screen py-5 px-2">
            <div className="flex flex-col justify-center items-center  gap-2">
              <Image src="/man.gif" alt="Tea" width={80} height={80} className="mt-5 w-30 rounded-full" />
              <h1 className="text-lg font-bold">Fund Yourself</h1>
              <h2 className="font-semibold text-center">your fans are available to help you</h2>
            </div>
            <div className="flex flex-col justify-center items-center  gap-2">
              <Image src="/dollar.gif" alt="Tea" width={80} height={80} className="mt-5 w-30 rounded-full" />
              <h1 className="text-lg font-bold">Fund Yourself</h1>
              <h2 className="font-semibold text-center">your fans are available to help you</h2>
            </div>
            <div className="flex flex-col justify-center items-center  gap-2">
              <Image src="/group.gif" alt="Tea" width={80} height={80} className="mt-5 w-30 rounded-full" />
              <h1 className="text-lg font-bold">Fund Yourself</h1>
              <h2 className="font-semibold text-center">your fans are available to help you</h2>
            </div>
          </div>
        </div>
        <hr className="bg-gray-900 h-1 w-screen" />
        <div className="text-white flex flex-col gap-10 px-5 py-5 md:px-20 justify-center items-center">
          <h1 className=" text-2xl md:text-3xl font-bold my-3">Learn More About Us</h1>
          <div className="text-white flex flex-col gap-10 text-lg ">
            <p
              className="text-center">At Get Me A Chai, we are dedicated to supporting developers, creators, and influencers
              by connecting them with their supporters. Our platform enables individuals to fund their
              projects and ideas, providing a space where creativity and innovation can thrive.</p>

            <p
              className="text-center">Our mission is to empower talented individuals by facilitating financial support,
              allowing them to focus on what they do best – creating. Whether you're a developer coding
              the next big app, a content creator making engaging videos, or an influencer sharing your passion,
              Get Me A Chai is here to help you achieve your goals.</p>

            <p
              className="text-center">We believe in the power of community and the impact of collective support.
              By providing a platform for patrons to contribute, we aim to transform dreams into reality
              and foster a culture of creativity and innovation.</p>
          </div>
        </div>
      </div>
    </main>
  );
}
