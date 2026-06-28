import React from 'react'
import { useNavigate } from 'react-router-dom';
import { CiMail } from 'react-icons/ci';
import { useState, useEffect } from "react";
const Forgot = () => {
    const navigate = useNavigate();
    const [timeLeft, setTimeLeft] = useState(0);
    const [error, setError] = useState("");
    useEffect(() => {
        if (timeLeft <= 0) return;

        const interval = setInterval(() => {
            setTimeLeft((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(interval);
    }, [timeLeft]);
    const handleSendOTP = (e) => {
        e.preventDefault();
        if (timeLeft > 0) {
            setError(`Please wait ${timeLeft} seconds before requesting another OTP.`);
            return;
        }
        setError("")

        // Call your Send OTP API here

        setTimeLeft(60); // Start 1-minute timer
    };
    return (

        <div className='flex flex-col items-center'>
            <div className='  max-w-110 max-h-194 text-white text-center flex flex-col items-center '>
                <h1 className='text-[32px] font-medium'>
                    Sentinel
                </h1>
                <div className='max-w-70 mb-10'>
                    <p className='font-medium '>
                        Enter your credentials to access your professional workspace.
                    </p>
                </div>
                <form className='bg-[#283044]/25 flex flex-col text-left min-w-110 p-10 rounded-2xl'>
                    <label>Email Address</label>
                    <div className="relative w-full mb-6">
                        <CiMail className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 text-xl" />

                        <input
                            type="text"
                            placeholder="name@gmail.com"
                            className="w-full bg-[#060E20] h-10 rounded-[5px] pl-10 pr-4 mt-2"
                        />
                    </div>
                    {error && (
                        <p className="text-red-500 text-sm text-center mb-3">
                            {error}
                        </p>    
                    )}
                    <div className='flex justify-center'>
                        <button onClick={handleSendOTP} className='bg-[#8083FF] text-[#0D0096] w-50 h-10 rounded-[5px] mb-6'>Send OTP</button>
                    </div>
                    <div className="text-center">
                        {timeLeft > 0 ? (
                            <p>
                                Didn't get an OTP? Try again in{" "}
                                <span className="font-semibold">
                                    {Math.floor(timeLeft / 60)}:
                                    {(timeLeft % 60).toString().padStart(2, "0")}
                                </span>
                            </p>
                        ) : (
                            <button
                                onClick={handleSendOTP}
                                className="text-[#8083FF] "
                            >
                                Resend OTP
                            </button>
                        )}
                    </div>
                </form>
            </div>
        </div>
    )
}

export default Forgot