"use client";

import Image from "next/image";
import { Mail, Lock, Eye, ArrowRight } from "lucide-react";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    router.push('/dashboard');
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-[#F4F7F9] relative overflow-hidden py-12 md:py-16">
      {/* Background blurs to match the subtle gradient in the original */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-5%] w-[800px] h-[800px] bg-pink-50/60 rounded-full blur-[100px]" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[800px] h-[800px] bg-blue-50/60 rounded-full blur-[100px]" />
      </div>

      <div className="bg-white rounded-[24px] shadow-[0_20px_60px_-15px_rgba(0,0,0,0.1)] flex flex-col md:flex-row w-[calc(100%-2rem)] md:w-full max-w-[1024px] mx-4 md:mx-auto overflow-hidden z-10 relative">
        {/* Left Side - Image */}
        <div className="hidden md:flex md:w-1/2 relative">
          <Image
            src="/restaurant-interior.png"
            alt="Restaurant Interior"
            fill
            className="object-cover"
            priority
          />
          {/* Dark Gradient Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-[#1A1514]/95 via-[#1A1514]/40 to-transparent flex flex-col justify-end px-12 py-14 text-white">
            <h2 className="text-[36px] font-bold mb-3 leading-[1.15] tracking-tight">
              Elevate the Gastronomic<br />Journey
            </h2>
            <p className="text-[#E5E7EB] text-[15px] leading-relaxed max-w-[95%] font-medium">
              Manage your culinary empire with precision and style. Welcome back to Kouwwa.
            </p>
          </div>
        </div>

        {/* Right Side - Login Form */}
        <div className="w-full md:w-1/2 px-10 py-[60px] md:px-14 flex flex-col bg-white">
          {/* Logo and Header */}
          <div className="flex items-center gap-3.5 mb-8">
            <div className="w-[56px] h-[56px] bg-[#0A0A0A] rounded-[8px] flex flex-col items-center justify-center shadow-sm relative">
              <div className="flex items-center justify-center mt-1">
                <span className="text-[#FF3B30] font-bold text-2xl leading-none -mr-1">k</span>
                <span className="text-[#FF2D55] font-bold text-2xl leading-none">b</span>
              </div>
              <span className="text-[5px] text-white/80 font-bold tracking-[0.2em] mt-1 uppercase">Kouwwa</span>
              <span className="text-[4px] text-white/50 font-medium tracking-widest uppercase">Display</span>
            </div>
            <span className="text-[22px] font-bold tracking-tight text-gray-900">Kouwwa</span>
          </div>

          <h1 className="text-[32px] font-bold text-[#111827] mb-2 tracking-tight">Merchant Portal</h1>
          <p className="text-[#6B7280] text-[15px] mb-10 font-medium">Please enter your credentials to access your dashboard.</p>

          <form className="flex flex-col" onSubmit={handleLogin}>
            {/* Email Field */}
            <div className="mb-6">
              <label className="block text-[11px] font-bold text-[#6B7280] tracking-wider uppercase mb-2">Email Address</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#6B7280]">
                  <Mail className="h-5 w-5" strokeWidth={2} />
                </div>
                <input
                  type="email"
                  required
                  placeholder="chef@gastronome.com"
                  className="w-full pl-[3.25rem] pr-4 h-[52px] bg-[#F3F4F6] border border-transparent rounded-[8px] text-gray-900 placeholder-[#9CA3AF] focus:bg-white focus:border-[#C83431] transition-all text-[15px] font-medium outline-none"
                />
              </div>
            </div>

            {/* Password Field */}
            <div className="mb-6">
              <div className="flex justify-between items-center mb-2">
                <label className="block text-[11px] font-bold text-[#6B7280] tracking-wider uppercase">Password</label>
                <a href="#" className="text-[12px] font-bold text-[#C83431] hover:text-[#B32B2B] transition-colors">Forgot Password?</a>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none text-[#6B7280]">
                  <Lock className="h-5 w-5" strokeWidth={2} />
                </div>
                <input
                  type="password"
                  required
                  placeholder="••••••••"
                  className="w-full pl-[3.25rem] pr-[3.25rem] h-[52px] bg-[#F3F4F6] border border-transparent rounded-[8px] text-gray-900 placeholder-[#9CA3AF] focus:bg-white focus:border-[#C83431] transition-all text-[15px] font-medium tracking-[0.2em] outline-none"
                />
                <div className="absolute inset-y-0 right-0 pr-4 flex items-center text-[#6B7280] cursor-pointer hover:text-gray-900 transition-colors">
                  <Eye className="h-5 w-5" strokeWidth={2} />
                </div>
              </div>
            </div>

            {/* Remember Me */}
            <div className="flex items-center gap-3 mb-8">
              <div className="relative flex items-center">
                <input
                  type="checkbox"
                  id="remember"
                  className="peer w-5 h-5 border-2 border-[#E5E7EB] bg-[#F3F4F6] rounded-[4px] text-[#C83431] cursor-pointer appearance-none checked:bg-[#C83431] checked:border-[#C83431] transition-all outline-none"
                />
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center text-white opacity-0 peer-checked:opacity-100">
                  <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="3.5">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"></path>
                  </svg>
                </div>
              </div>
              <label htmlFor="remember" className="text-[14px] font-medium text-[#4B5563] cursor-pointer select-none">Remember this device for 30 days</label>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              className="w-full bg-[#C83431] hover:bg-[#B32B2B] text-white font-semibold h-[56px] rounded-[10px] flex items-center justify-center gap-2 transition-all shadow-[0_8px_16px_rgba(200,52,49,0.25)] active:scale-[0.98] text-[16px]"
            >
              Sign In to Backend
              <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
            </button>
          </form>

          {/* Divider and Footer */}
          <div className="mt-[48px] pt-8 border-t border-gray-100 text-center">
            <p className="text-[13px] font-medium text-[#6B7280]">
              New partner? <a href="#" className="text-[#C83431] hover:text-[#B32B2B] font-bold ml-1 transition-colors">Apply for a merchant account</a>
            </p>
          </div>
        </div>
      </div>

      {/* Support Center Button */}
      <div className="fixed bottom-6 right-6 z-20">
        <button className="bg-[#DCE9FC] hover:bg-[#C5DAF9] text-[#1E3A8A] px-5 py-2.5 rounded-full flex items-center gap-2.5 shadow-sm font-bold text-[14px] transition-colors active:scale-95 group">
          <div className="bg-[#1E3A8A] text-[#DCE9FC] rounded-full w-[20px] h-[20px] flex items-center justify-center font-bold text-[12px]">
            ?
          </div>
          Support Center
        </button>
      </div>
    </div>
  );
}
