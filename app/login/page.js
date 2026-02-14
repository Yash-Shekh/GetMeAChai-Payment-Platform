"use client"
import { useSession, signIn, signOut } from "next-auth/react"
import React from 'react'
import { useRouter } from "next/navigation"

const page = () => {
    const { data: session } = useSession()
    if(session){
        const router = useRouter()
        router.push('/dashboard')
        console.log(session)
    }
    return (
        <div className='min-h-[92.5vh] flex flex-col items-center justify-center  gap-10'>
            <h1 className='text-4xl text-white font-bold '>Login to get start</h1>


            <div className="flex flex-col items-center space-y-4 p-6 bg-gray-100 rounded-lg shadow-md w-75 md:w-full max-w-sm ">

                <button
                    className="w-full flex items-center justify-center space-x-2 
                bg-white border border-gray-300 rounded-md py-2 hover:bg-gray-200 transition">
                    <img src="https://img.icons8.com/?size=512&id=17950&format=png" alt="Google" className="w-7" />
                    <span className="text-gray-700 font-medium">Google</span>
                </button>

                <button
                    className="w-full flex items-center justify-center space-x-2
                  bg-blue-600 text-white rounded-md py-2 hover:bg-blue-700 transition">
                    <img src="https://img.icons8.com/?size=512&id=118467&format=png" alt="Facebook" className="w-7 invert" />
                    <span className="font-semibold">Facebook</span>
                </button>

                <button
                onClick={()=>{signIn("github")}}
                    className="w-full flex items-center justify-center space-x-2 bg-white border
                 border-gray-300 text-gray-800 rounded-md py-2 hover:bg-gray-200 transition">
                    <img src="https://cdn-icons-png.flaticon.com/512/25/25231.png" alt="GitHub" className="w-7 " />
                    <span className="font-semibold">GitHub</span>
                </button>

                <button
                    className="w-full flex items-center justify-center space-x-2 bg-black 
                text-white rounded-md py-2 hover:bg-gray-800 transition">
                    <img src="https://img.icons8.com/?size=512&id=30840&format=png" alt="Apple" className="w-7 invert" />
                    <span className="font-medium">Apple</span>
                </button>

            </div>

        </div>
    )
}

export default page
