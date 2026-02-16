'use client';

import { Eye, EyeOff } from 'lucide-react';
import Link from 'next/link';

import { useState } from 'react';

export default function LoginPage() {
    const [passwordVisible, setPasswordVisible] = useState<boolean>(false);
    return (
        <div className="min-h-screen flex items-center justify-center p-4" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.9), rgba(0,0,0,0.5)), url('/background.jpg')", backgroundSize: 'cover', backgroundPosition: 'center', backgroundRepeat: 'no-repeat' }}>
            <div className="w-full max-w-5xl rounded-2xl overflow-hidden shadow-2xl flex flex-col md:flex-row  border border-slate-700/50 ">
                {/* Left: Login form */}
                <section className="flex-1 p-8 md:p-10 bg-transparent ">
                    <div className="flex items-center justify-center gap-2 mb-8">
                        <div className="w-9 h-9 rounded-lg bg-violet-500/90 flex items-center justify-center">
                            <span className="text-white font-bold text-lg ">B</span>
                        </div>
                        <span className="text-white font-bold text-xl">BRMH.ai</span>
                    </div>
                    <h1 className="text-3xl font-bold text-white mb-1 text-center">Welcome back</h1>
                    <p className="text-slate-400 text-sm mb-6 text-center">Sign in to your secure account</p>

                    <div className="flex gap-3 mb-4">
                        <button
                            type="button"
                            className="flex-1 py-2.5 px-4 rounded-full border border-slate-500/60 bg-transparent hover:bg-slate-900/50 text-slate-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <svg className="w-5 h-5" viewBox="0 0 24 24">
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                            <span className="text-sm font-medium">Google</span>
                        </button>
                        <button
                            type="button"
                            className="flex-1 py-2.5 px-4 rounded-full border border-slate-500/60 bg-transparent hover:bg-slate-900/50 text-slate-300 flex items-center justify-center gap-2 transition-colors  cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#fff" viewBox="0 0 256 256"><path d="M208.31,75.68A59.78,59.78,0,0,0,202.93,28,8,8,0,0,0,196,24a59.75,59.75,0,0,0-48,24H124A59.75,59.75,0,0,0,76,24a8,8,0,0,0-6.93,4,59.78,59.78,0,0,0-5.38,47.68A58.14,58.14,0,0,0,56,104v8a56.06,56.06,0,0,0,48.44,55.47A39.8,39.8,0,0,0,96,192v8H72a24,24,0,0,1-24-24A40,40,0,0,0,8,136a8,8,0,0,0,0,16,24,24,0,0,1,24,24,40,40,0,0,0,40,40H96v16a8,8,0,0,0,16,0V192a24,24,0,0,1,48,0v40a8,8,0,0,0,16,0V192a39.8,39.8,0,0,0-8.44-24.53A56.06,56.06,0,0,0,216,112v-8A58.14,58.14,0,0,0,208.31,75.68ZM200,112a40,40,0,0,1-40,40H112a40,40,0,0,1-40-40v-8a41.74,41.74,0,0,1,6.9-22.48A8,8,0,0,0,80,73.83a43.81,43.81,0,0,1,.79-33.58,43.88,43.88,0,0,1,32.32,20.06A8,8,0,0,0,119.82,64h32.35a8,8,0,0,0,6.74-3.69,43.87,43.87,0,0,1,32.32-20.06A43.81,43.81,0,0,1,192,73.83a8.09,8.09,0,0,0,1,7.65A41.72,41.72,0,0,1,200,104Z"></path></svg>
                            <span className="text-sm font-medium">Github</span>
                        </button>
                        <button
                            type="button"
                            className="flex-1 py-2.5 px-4 rounded-full border border-slate-500/60 bg-transparent hover:bg-slate-900/50 text-slate-300 flex items-center justify-center gap-2 transition-colors cursor-pointer"
                        >
                            <svg className="w-5 h-5" fill="#1877F2" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                            </svg>
                            <span className="text-sm font-medium">Facebook</span>
                        </button>
                    </div>

                    <button
                        type="button"
                        className="w-full py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-medium flex items-center justify-center gap-2 mb-6 transition-all cursor-pointer"
                    >
                        <div className="w-5 h-5 rounded bg-white/20 flex items-center justify-center">
                            <span className="text-white font-bold text-xs">B</span>
                        </div>
                        Login with BRMH
                    </button>

                    <div className="relative mb-6">

                        <div className="relative flex justify-center text-sm items-center">
                            <span className='flex-1  h-px w-10 bg-gray-500'></span> <span className="px-3 bg-none text-slate-400">Or continue with Email</span> <span className='flex-1  h-px w-10 bg-gray-500'></span>
                        </div>
                    </div>

                    <form className="space-y-4">
                        <div>
                            <label className="block text-slate-400 text-sm font-medium mb-1.5">
                                Email, Username, or Phone Number
                            </label>
                            <input
                                type="text"
                                className="w-full px-4 py-3  bg-transparent text-white placeholder-slate-500 border-0 border-b border-slate-200 focus:outline-none focus:ring-0 focus:border-b-violet-500"
                                placeholder="Enter email, username, or phone"
                            />

                        </div>
                        <div>
                            <label className="block text-slate-400 text-sm font-medium mb-1.5">Password</label>
                            <div className="relative">
                                <input
                                    type={passwordVisible ? "text" : "password"}
                                    className="w-full px-4 py-3 pr-10 bg-transparent text-white placeholder-slate-500 border-0 border-b border-slate-200 focus:outline-none focus:ring-0 focus:border-b-violet-500"
                                    placeholder="Enter your password"
                                />
                                <button
                                    type="button"
                                    onClick={() => setPasswordVisible(!passwordVisible)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-300 cursor-pointer p-0.5 flex items-center justify-center"
                                    aria-label={passwordVisible ? 'Hide password' : 'Show password'}
                                >
                                    {passwordVisible ? (
                                        <EyeOff className="w-5 h-5" />
                                    ) : (
                                        <Eye className="w-5 h-5" />
                                    )}
                                </button>
                            </div>
                        </div>
                        <div className="flex items-center justify-between">
                            <label className="flex items-center gap-2 cursor-pointer">
                                <input type="checkbox" className="w-4 h-4 rounded border-slate-500 text-violet-500 focus:ring-violet-500 bg-slate-700 border-slate-500" />
                                <span className="text-slate-400 text-sm">Remember me</span>
                            </label>
                            <Link href="/auth/forgot-password" className="text-sm font-medium text-violet-400 hover:text-violet-300 transition-colors">
                                Forgot Password?
                            </Link>
                        </div>
                        <button
                            type="submit"
                            className=" cursor-pointer  w-full py-3 rounded-full bg-gradient-to-r from-violet-600 to-indigo-600 hover:from-violet-500 hover:to-indigo-500 text-white font-semibold transition-all"
                        >
                            Sign In
                        </button>
                    </form>

                    <p className="mt-6 text-center text-slate-400 text-sm">
                        Don&apos;t have an account?{' '}
                        <Link href="/auth/signup" className="font-medium text-violet-400 hover:text-violet-300 transition-colors">
                            Create Account
                        </Link>
                    </p>
                </section>

                {/* Right: Secure by Design */}
                <section className="flex-1 p-8 md:p-10 bg-transparent border-t md:border-t-0 md:border-l border-slate-700/50 flex flex-col justify-center items-center">
                    <div className="flex items-center gap-2 mb-24  text-center justify-center ">
                        <div className="w-9 h-9 rounded-lg bg-violet-500/90 flex items-center justify-center ">
                            <svg className="w-5 h-5 text-white " fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
                            </svg>
                        </div>
                        <h2 className="text-3xl font-bold text-white ">Secure by Design</h2>
                    </div>
                    <ul className="space-y-6 text-xl">
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 w-3 h-3 rounded-full bg-emerald-500 mt-1.5" />
                            <div>
                                <h3 className="font-semibold text-white">End-to-End Encryption</h3>
                                <p className="text-slate-400 text-base mt-0.5">Your data is protected with military-grade encryption standards</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 w-3 h-3 rounded-full bg-blue-500 mt-1.5" />
                            <div>
                                <h3 className="font-semibold text-white">Multi-Factor Authentication</h3>
                                <p className="text-slate-400 text-base mt-0.5">Additional security layers to protect your account</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 w-3 h-3 rounded-full bg-violet-500 mt-1.5" />
                            <div>
                                <h3 className="font-semibold text-white">Zero-Trust Security</h3>
                                <p className="text-slate-400 text-base mt-0.5">Every request is verified and authenticated</p>
                            </div>
                        </li>
                        <li className="flex gap-4">
                            <span className="flex-shrink-0 w-3 h-3 rounded-full bg-violet-500 mt-1.5" />
                            <div>
                                <h3 className="font-semibold text-white">Trusted by 10,000+ companies</h3>
                                <p className="text-slate-400 text-base mt-0.5">Join the growing community of businesses that trust AuthVerse for their security needs.</p>

                            </div>
                        </li>
                    </ul>
                </section>
            </div>
        </div>
    );
}
