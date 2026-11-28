import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, ArrowRight } from "lucide-react";

export default function Login() {
    const [showPassword, setShowPassword] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        // Handle form submission logic here
    }

    return (
        <div className="relative min-h-screen flex items-center justify-center overflow-hidden bg-slate-950 px-4 py-10">

            {/* Background Effects */}
            <div className="absolute -top-32 -left-32 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
            <div className="absolute -bottom-32 -right-32 h-96 w-96 rounded-full bg-purple-600/20 blur-3xl" />

            {/* Login Card */}
            <div className="relative w-full max-w-md rounded-3xl border border-white/10 bg-white/[0.07] p-8 shadow-2xl shadow-black/30 backdrop-blur-2xl sm:p-10">

                {/* Logo */}
                <div className="mb-8 flex justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg shadow-blue-500/30">
                        <Lock className="h-7 w-7 text-white" />
                    </div>
                </div>

                {/* Heading */}
                <div className="mb-9 text-center">
                    <h1 className="text-3xl font-bold tracking-tight text-white">
                        Welcome Back 👋
                    </h1>

                    <p className="mt-3 text-sm text-gray-400">
                        Sign in to continue to your account
                    </p>
                </div>

                {/* Form */}
                <form onSubmit={handleSubmit} className="space-y-6">

                    {/* Email */}
                    <div>
                        <label className="mb-2 block text-sm font-medium text-gray-300">
                            Email Address
                        </label>

                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />

                            <input
                                type="email"
                                placeholder="name@example.com"
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-4 text-white placeholder-gray-500 outline-none transition-all focus:border-blue-500 focus:bg-white/10 focus:ring-4 focus:ring-blue-500/10"
                                required
                            />
                        </div>
                    </div>

                    {/* Password */}
                    <div>
                        <div className="mb-2 flex items-center justify-between">
                            <label className="text-sm font-medium text-gray-300">
                                Password
                            </label>

                            <button
                                type="button"
                                className="text-xs font-medium text-blue-400 transition hover:text-blue-300"
                            >
                                Forgot password?
                            </button>
                        </div>

                        <div className="relative">
                            <Lock className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-500" />

                            <input
                                type={showPassword ? "text" : "password"}
                                placeholder="Enter your password"
                                className="w-full rounded-xl border border-white/10 bg-white/5 py-3.5 pl-12 pr-12 text-white placeholder-gray-500 outline-none transition-all focus:border-blue-500 focus:bg-white/10 focus:ring-4 focus:ring-blue-500/10"
                                required
                            />

                            <button
                                type="button"
                                onClick={() => setShowPassword(!showPassword)}
                                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 transition hover:text-white"
                                aria-label={showPassword ? "Hide password" : "Show password"}
                            >
                                {showPassword ? (
                                    <EyeOff size={20} />
                                ) : (
                                    <Eye size={20} />
                                )}
                            </button>
                        </div>
                    </div>

                    {/* Remember Me */}
                    <div className="flex items-center justify-between">
                        <label className="flex cursor-pointer items-center gap-2 text-sm text-gray-400">
                            <input
                                type="checkbox"
                                className="h-4 w-4 rounded border-gray-600 accent-blue-500"
                            />
                            Remember me
                        </label>
                    </div>

                    {/* Login Button */}
                    <button
                        type="submit"
                        className="group flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-purple-600 py-3.5 font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-300 hover:-translate-y-0.5 hover:from-blue-500 hover:to-purple-500 hover:shadow-xl hover:shadow-blue-500/30 active:translate-y-0"
                    >
                        Sign In

                        <ArrowRight
                            size={19}
                            className="transition-transform group-hover:translate-x-1"
                        />
                    </button>

                </form>

                {/* Divider */}
                <div className="my-7 flex items-center gap-4">
                    <div className="h-px flex-1 bg-white/10" />
                    <span className="text-xs font-medium text-gray-500">
                        OR CONTINUE WITH
                    </span>
                    <div className="h-px flex-1 bg-white/10" />
                </div>

                {/* Google Login */}
                <button
                    type="button"
                    className="flex w-full items-center justify-center gap-3 rounded-xl border border-white/10 bg-white/5 py-3.5 font-medium text-gray-200 transition-all hover:border-white/20 hover:bg-white/10"
                >
                    <span className="text-xl font-bold text-white">G</span>
                    Continue with Google
                </button>

                {/* Signup */}
                <p className="mt-8 text-center text-sm text-gray-400">
                    Don't have an account?{" "}
                    <a
                        href="/signup"
                        className="font-semibold text-blue-400 transition hover:text-blue-300"
                    >
                        Create Account
                    </a>
                </p>

            </div>
        </div>
    );
}
