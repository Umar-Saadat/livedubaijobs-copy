import React from 'react'

const SignupComponent = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">

      {/* CARD */}
      <div className="w-full max-w-[420px] bg-white rounded-[18px] shadow-[0_10px_40px_rgba(0,0,0,0.08)] p-10">

        {/* Title */}
        <h1 className="text-[34px] font-bold text-[#1f2a44] text-center">
          Create Account
        </h1>

        <p className="text-center text-[#6b7280] mt-2 mb-8">
          Start your career journey today
        </p>

        {/* Form */}
        <form className="flex flex-col gap-4">

          <input
            type="text"
            placeholder="Full name"
            className="w-full p-4 rounded-[12px] border border-[#e5e7eb] outline-none focus:border-[#4f46e5]"
          />

          <input
            type="email"
            placeholder="Email address"
            className="w-full p-4 rounded-[12px] border border-[#e5e7eb] outline-none focus:border-[#4f46e5]"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-[12px] border border-[#e5e7eb] outline-none focus:border-[#4f46e5]"
          />

          {/* button */}
          <button className="bg-[#4f46e5] text-white py-3 rounded-[12px] font-semibold hover:bg-[#4338ca] transition">
            Sign Up
          </button>

        </form>

        {/* bottom text */}
        <p className="text-center text-[#6b7280] mt-6 text-[14px]">
          Already have an account?{" "}
          <a href="/login" className="text-[#4f46e5] font-semibold">
            Login
          </a>
        </p>

      </div>
    </div>
  )
}

export default SignupComponent