import React, { useState } from 'react';
import { Eye, EyeOff, BookOpen, Github } from 'lucide-react';
import { useNavigate } from "react-router-dom";
const RegisterForm = ({ onSwitchToLogin, onSubmit, isLoading }) => {
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [error, setError] = useState(null);

    const [formData, setFormData] = useState({
        firstName: '',
        email: '',
        phone: '',
        password: '',
        confirmPassword: ''
    });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (error) setError(null);
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (formData.password !== formData.confirmPassword) {
            setError("Passwords do not match");
            return;
        }

        onSubmit(formData);
    };

    // Google Icon SVG
    const GoogleIcon = () => (
        <svg className="w-5 h-5" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4" />
            <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853" />
            <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05" />
            <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335" />
        </svg>
    );

    return (
        <div className="w-full max-w-sm mx-auto p-2">
            <div className="text-center mb-6">
                <div className="flex items-center justify-center gap-2 mb-2">
                    <BookOpen className="w-6 h-6 text-brand-500" />
                    <span className="text-xl font-bold text-slate-800">Bookify</span>
                </div>
                <h2 className="text-xl text-slate-600 font-medium">Create an Account!</h2>
            </div>

            {/* Social Login */}
            <div className="flex gap-4 mb-6">
                <button type="button" className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <GoogleIcon />
                </button>
                <button type="button" className="flex-1 flex items-center justify-center gap-2 py-2 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors">
                    <Github className="w-5 h-5 text-slate-800" />
                </button>
            </div>

            <div className="relative mb-6">
                <div className="absolute inset-0 flex items-center">
                    <div className="w-full border-t border-gray-200"></div>
                </div>
                <div className="relative flex justify-center text-[10px] text-gray-400 uppercase tracking-wider font-medium">
                    <span className="bg-white px-3">Or Register with Email</span>
                </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">

                {/* Number (Phone) */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="phone">
                        Number
                    </label>
                    <input
                        type="tel"
                        id="phone"
                        name="phone"
                        required
                        value={formData.phone}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all text-sm text-slate-800 placeholder:text-slate-300"
                        placeholder="+1 234 567 8900"
                    />
                </div>

                {/* Email Address */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="email">
                        Email Address
                    </label>
                    <input
                        type="email"
                        id="email"
                        name="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all text-sm text-slate-800 placeholder:text-slate-300"
                        placeholder="name@example.com"
                    />
                </div>

                {/* First Name */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="firstName">
                        First Name
                    </label>
                    <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        required
                        value={formData.firstName}
                        onChange={handleChange}
                        className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all text-sm text-slate-800 placeholder:text-slate-300"
                        placeholder="John"
                    />
                </div>

                {/* Password */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="password">
                        Password
                    </label>
                    <div className="relative">
                        <input
                            type={showPassword ? "text" : "password"}
                            id="password"
                            name="password"
                            required
                            value={formData.password}
                            onChange={handleChange}
                            className="w-full px-4 py-2.5 bg-white border border-gray-200 rounded-md focus:ring-1 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all text-sm text-slate-800 placeholder:text-slate-300"
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                        >
                            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                </div>

                {/* Confirm Password */}
                <div>
                    <label className="block text-xs font-medium text-slate-600 mb-1" htmlFor="confirmPassword">
                        Confirm Password
                    </label>
                    <div className="relative">
                        <input
                            type={showConfirmPassword ? "text" : "password"}
                            id="confirmPassword"
                            name="confirmPassword"
                            required
                            value={formData.confirmPassword}
                            onChange={handleChange}
                            className={`w-full px-4 py-2.5 bg-white border rounded-md focus:ring-1 focus:ring-brand-500 outline-none transition-all text-sm text-slate-800 placeholder:text-slate-300 ${error ? 'border-red-500' : 'border-gray-200 focus:border-brand-500'}`}
                            placeholder="••••••••"
                        />
                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 focus:outline-none"
                        >
                            {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                    </div>
                    {error && <p className="text-xs text-red-500 mt-1">{error}</p>}
                </div>

                {/* Submit Button */}
                <button
                    type="submit"
                    disabled={isLoading}
                    className="w-full bg-slate-900 text-white font-medium py-2.5 rounded-md hover:bg-slate-800 focus:ring-4 focus:ring-slate-900/20 transition-all disabled:opacity-70 disabled:cursor-not-allowed flex items-center justify-center mt-6"
                >
                    {isLoading ? (
                        <span className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                    ) : (
                        'Continue'
                    )}
                </button>
            </form>

            <div className="mt-6 text-center">
                <div className="relative flex justify-center text-xs">
                    <span className="bg-white px-2 text-slate-400">OR SIGN UP</span>
                </div>
            </div>

            <div className="mt-4 flex justify-center">
                <button
                    onClick={onSwitchToLogin}
                    className="text-xs text-slate-500 hover:text-brand-600 transition-colors"
                >
                    Already have an account? <span className="font-semibold text-slate-800 hover:underline">Login</span>
                </button>
            </div>
        </div>
    );
};

export default RegisterForm;