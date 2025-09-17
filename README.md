import React from "react";
import { FaArrowRotateLeft } from "react-icons/fa6";

const Signup = () => {
  return (
    <div className="h-[100vh] flex items-center justify-center px-5 lg:px-0">
      <div className="max-w-screen-xl bg-white border shadow sm:rounded-lg flex justify-center flex-1">
        {/* Keep same width on all screens */}
        <div className="w-full max-w-lg p-6 sm:p-12">
          <div className="flex flex-col items-center">
            <div className="w-full flex-1 mt-8">
              <div className="w-full flex flex-col gap-6">
                {/* Heading in one line */}
                <h1 style={{fontSize:"1.2em"}}className="text-center text-black-900">
                  Sign up witor Login
                </h1>

                {/* Sign up with Google input with icon */}
                <div className="flex items-center w-full px-5 py-3 rounded-lg font-medium bg-black-100 border border-gray-200 text-gray-700 focus-within:border-gray-400 focus-within:bg-white">
                  <FaArrowRotateLeft className="text-black-900 mr-3 text-lg" />
                  <input
                    type="text"
                    className="flex-1 bg-transparent focus:outline-none text-sm placeholder-gray-500"
                    placeholder="Sign up with Google"
                  />
                </div>

                {/* Already have an account input */}
                <input
                  className="w-full px-5 py-3 rounded-lg font-medium bg-black-100 border border-gray-200 placeholder-gray-500 text-sm focus:outline-none focus:border-gray-400 focus:bg-white"
                  type="text"
                  placeholder="Already have an account?"
                />

                {/* Bottom text */}
                <p className="mt-6 text-xs text-black-600 text-center">
                  Already have an account?{" "}
                  <a href="">
                    <span className="text-black-900 font-semibold underline">Log in</span>
                  </a>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Signup;

