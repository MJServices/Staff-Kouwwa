"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Search, Bell, HelpCircle, User, LayoutDashboard, 
  UtensilsCrossed, FileText, Users, Settings, Plus,
  Store, MapPin, Palette, Upload, Clock, History,
  CheckCircle2, Circle, Sparkles, Info, Save, Menu, X
} from "lucide-react";

export default function SettingsPage() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F8FAFC] overflow-hidden font-sans text-gray-900">
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar - Copied from Orders Page as requested */}
      <aside className={`w-[240px] bg-[#1A1F2C] text-white flex flex-col justify-between shrink-0 h-full fixed lg:relative z-50 transition-transform duration-300 ease-in-out ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}>
        <div>
          {/* Logo & Mobile Close */}
          <div className="h-[100px] flex items-center justify-between px-6 border-b border-white/10">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-white rounded-md flex items-center justify-center mr-3 relative shrink-0 shadow-sm">
                <div className="text-[#1A1F2C] font-bold text-xs flex flex-col items-center leading-none">
                  <span className="text-[#C83431] text-lg">K</span>
                  <span className="text-[6px] uppercase tracking-wider font-semibold">KOUWWA</span>
                </div>
              </div>
              <div className="flex flex-col justify-center">
                <h1 className="text-lg font-bold tracking-wider leading-tight">KOUWWA</h1>
                <span className="text-[11px] text-gray-400 font-medium">Merchant Admin</span>
              </div>
            </div>
            <button 
              className="lg:hidden text-gray-400 hover:text-white"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex flex-col gap-2 px-4 mt-6 overflow-y-auto max-h-[calc(100vh-200px)]">
            <Link href="/dashboard" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              Overview
            </Link>
            <Link href="/menu" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
              <UtensilsCrossed className="w-5 h-5" />
              Menu
            </Link>
            <Link href="/orders" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
              <FileText className="w-5 h-5" />
              Orders
            </Link>
            <Link href="/staff" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
              <Users className="w-5 h-5" />
              Staff
            </Link>
            <Link href="/settings" className="flex items-center gap-3 bg-[#C83431] text-white px-4 py-3 rounded-md font-medium transition-colors shadow-sm">
              <Settings className="w-5 h-5" />
              Settings
            </Link>
          </nav>
        </div>

        {/* Bottom Button */}
        <div className="p-4 mb-4 mt-auto">
          <button className="w-full bg-[#C83431] hover:bg-[#B32B2B] text-white py-3 rounded-md font-medium transition-colors flex items-center justify-center gap-2 shadow-sm">
            <Plus className="w-5 h-5" />
            <span className="truncate">Create New Listing</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto relative bg-[#F8FAFC]">
        
        {/* Header */}
        <header className="h-[80px] shrink-0 flex items-center justify-between px-4 lg:px-8 bg-white border-b border-gray-100 sticky top-0 z-40 gap-4">
          
          {/* Mobile Menu Button & Top Left Navigation Tabs */}
          <div className="flex items-center gap-4 lg:gap-8 h-full flex-1 min-w-0">
            <button 
              className="lg:hidden text-gray-600 hover:text-gray-900 p-2 -ml-2 shrink-0"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="text-[16px] lg:text-[18px] font-bold text-gray-900 flex items-center h-full shrink-0 truncate">
              Settings <span className="text-gray-300 mx-2 lg:mx-3 hidden sm:inline">|</span>
            </div>
            <div className="hidden md:flex items-center h-full gap-8">
              <a href="#" className="h-full flex items-center text-[14px] font-bold text-[#C83431] border-b-[3px] border-[#C83431] relative top-[1px]">
                Configuration
              </a>
              <a href="#" className="h-full flex items-center text-[14px] font-medium text-gray-500 hover:text-gray-900 transition-colors">
                Integrations
              </a>
              <a href="#" className="h-full flex items-center text-[14px] font-medium text-gray-500 hover:text-gray-900 transition-colors">
                Billing
              </a>
            </div>
          </div>

          {/* Top Nav Actions */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <button className="text-gray-400 hover:text-gray-600 transition-colors hidden sm:block">
              <Bell className="w-5 h-5 fill-current" />
            </button>
            <button className="hidden sm:flex w-6 h-6 rounded-full bg-gray-500 text-white items-center justify-center hover:bg-gray-600 font-bold text-sm shadow-sm transition-colors">
              ?
            </button>
            <div className="w-[1px] h-6 bg-gray-200 mx-0 sm:mx-2 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-[13px] font-bold text-gray-900 leading-tight">Julian Casablancas</div>
                <div className="text-[11px] text-gray-400 font-medium">General Manager</div>
              </div>
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#1A1F2C] flex items-center justify-center overflow-hidden shadow-sm relative shrink-0">
                <div className="w-full h-full bg-[#3A506B] flex items-center justify-center text-white text-xs font-bold">JC</div>
              </div>
            </div>
          </div>
        </header>

        {/* Settings Content */}
        <div className="p-4 lg:p-8 pb-40 flex flex-col max-w-[1400px] w-full mx-auto">
          
          {/* Title Area */}
          <div className="mb-6 lg:mb-8 mt-2">
            <h2 className="text-[28px] lg:text-[32px] font-bold text-gray-900 tracking-tight mb-1 lg:mb-2 leading-none">Store Configuration</h2>
            <p className="text-[#4A657A] text-[14px] lg:text-[15px] font-medium mb-6">
              Manage your restaurant's identity, operating hours, and operational preferences.
            </p>
            
            {/* Pill Tabs */}
            <div className="flex overflow-x-auto hide-scrollbar bg-[#F1F5F9] rounded-xl p-1.5 shadow-inner w-full md:w-auto md:inline-flex">
              <button className="bg-white text-[#C83431] text-[12px] lg:text-[13px] font-bold px-4 lg:px-6 py-2 rounded-lg shadow-sm whitespace-nowrap">General</button>
              <button className="text-gray-500 text-[12px] lg:text-[13px] font-medium px-4 lg:px-6 py-2 rounded-lg hover:text-gray-700 transition-colors whitespace-nowrap">Business Hours</button>
              <button className="text-gray-500 text-[12px] lg:text-[13px] font-medium px-4 lg:px-6 py-2 rounded-lg hover:text-gray-700 transition-colors whitespace-nowrap">Payments</button>
              <button className="text-gray-500 text-[12px] lg:text-[13px] font-medium px-4 lg:px-6 py-2 rounded-lg hover:text-gray-700 transition-colors whitespace-nowrap">Notifications</button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-6 lg:gap-8">
            {/* Left Column - Main Forms */}
            <div className="flex-[2] flex flex-col gap-6 lg:gap-8">
              
              {/* Card 1: General Information */}
              <div className="bg-white rounded-2xl p-5 lg:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#FEF2F2] flex items-center justify-center shrink-0">
                    <Store className="w-5 h-5 lg:w-6 lg:h-6 text-[#C83431]" />
                  </div>
                  <div>
                    <h3 className="text-[17px] lg:text-[19px] font-bold text-gray-900 leading-tight">General Information</h3>
                    <p className="text-[12px] lg:text-[13px] text-blue-900/50 font-medium">Basic identity details for your storefront</p>
                  </div>
                </div>

                <div className="space-y-4 lg:space-y-6">
                  <div>
                    <label className="block text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2">RESTAURANT NAME</label>
                    <input 
                      type="text" 
                      defaultValue="The Sensory Gastronome" 
                      className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 lg:py-3.5 text-[13px] lg:text-[14px] text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#C83431]/20 focus:border-[#C83431] transition-all"
                    />
                  </div>
                  
                  <div className="flex flex-col sm:flex-row gap-4 lg:gap-6">
                    <div className="flex-1">
                      <label className="block text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2">CONTACT EMAIL</label>
                      <input 
                        type="email" 
                        defaultValue="hello@sensorygastronome.com" 
                        className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 lg:py-3.5 text-[13px] lg:text-[14px] text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#C83431]/20 focus:border-[#C83431] transition-all"
                      />
                    </div>
                    <div className="flex-1">
                      <label className="block text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2">PHONE NUMBER</label>
                      <input 
                        type="tel" 
                        defaultValue="+1 (555) 234-8900" 
                        className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl px-4 py-3 lg:py-3.5 text-[13px] lg:text-[14px] text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#C83431]/20 focus:border-[#C83431] transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2">PHYSICAL ADDRESS</label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                      <input 
                        type="text" 
                        defaultValue="721 Gastronomy Way, Culinary District, NY 10012" 
                        className="w-full bg-[#F8FAFC] border border-gray-200 rounded-xl pl-11 pr-4 py-3 lg:py-3.5 text-[13px] lg:text-[14px] text-gray-900 font-medium focus:outline-none focus:ring-2 focus:ring-[#C83431]/20 focus:border-[#C83431] transition-all"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Card 2: Brand Identity */}
              <div className="bg-white rounded-2xl p-5 lg:p-8 shadow-sm border border-gray-100">
                <div className="flex items-center gap-4 mb-6 lg:mb-8">
                  <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#F0F9FF] flex items-center justify-center shrink-0">
                    <Palette className="w-5 h-5 lg:w-6 h-6 text-[#0284C7]" />
                  </div>
                  <div>
                    <h3 className="text-[17px] lg:text-[19px] font-bold text-gray-900 leading-tight">Brand Identity</h3>
                    <p className="text-[12px] lg:text-[13px] text-blue-900/50 font-medium">Customize how your brand looks to customers</p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-6 lg:gap-8">
                  <div className="flex flex-col items-center">
                    <div className="w-32 h-32 bg-[#1A1F2C] rounded-2xl flex flex-col items-center justify-center shadow-inner relative overflow-hidden mb-3">
                      {/* Fake logo */}
                      <div className="flex flex-col items-center">
                        <div className="w-8 h-8 rounded-full bg-cyan-400 mb-1 flex items-center justify-center relative overflow-hidden">
                          <div className="w-4 h-8 bg-[#1A1F2C] absolute left-0"></div>
                        </div>
                        <span className="text-[7px] text-cyan-400 font-bold uppercase tracking-widest">WOOD TAVERN</span>
                        <span className="text-[5px] text-gray-400 uppercase tracking-widest mt-0.5">CAFE & BAR</span>
                      </div>
                    </div>
                    <span className="text-[10px] font-bold text-blue-900/60 uppercase tracking-wider">MAIN LOGO</span>
                  </div>

                  <div className="flex-1 border-2 border-dashed border-[#C83431]/30 rounded-2xl bg-[#FEF2F2]/50 hover:bg-[#FEF2F2] transition-colors cursor-pointer flex flex-col items-center justify-center relative group py-8">
                    <div className="w-10 h-10 rounded-full bg-[#E2E8F0] flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                      <Upload className="w-4 h-4 text-gray-600" />
                    </div>
                    <div className="text-[13px] lg:text-[14px] font-bold text-gray-900 mb-1 text-center px-4">Click to upload or drag and drop</div>
                    <div className="text-[11px] lg:text-[12px] text-gray-500 font-medium text-center px-4">SVG, PNG, JPG or GIF (max. 800x400px)</div>
                  </div>
                </div>
              </div>

              {/* Card 3: Business Hours */}
              <div className="bg-white rounded-2xl p-5 lg:p-8 shadow-sm border border-gray-100">
                <div className="flex flex-col sm:flex-row sm:items-start justify-between mb-6 lg:mb-8 gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-xl bg-[#ECFDF5] flex items-center justify-center shrink-0">
                      <Clock className="w-5 h-5 lg:w-6 lg:h-6 text-[#059669]" />
                    </div>
                    <div>
                      <h3 className="text-[17px] lg:text-[19px] font-bold text-gray-900 leading-tight">Business Hours</h3>
                      <p className="text-[12px] lg:text-[13px] text-blue-900/50 font-medium">Set your weekly operating schedule</p>
                    </div>
                  </div>
                  <button className="flex items-center justify-center gap-1.5 text-[#C83431] text-[13px] font-bold hover:bg-red-50 px-3 py-1.5 rounded-lg transition-colors border border-red-100 sm:border-transparent w-full sm:w-auto">
                    <History className="w-4 h-4" /> Holiday Exceptions
                  </button>
                </div>

                <div className="space-y-3">
                  {/* Monday */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#F8FAFC] rounded-xl p-4 border border-gray-100 gap-3">
                    <div className="flex items-center gap-3 w-[150px]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#059669]"></div>
                      <span className="text-[14px] font-bold text-gray-900">Monday</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-center sm:justify-start">
                      <div className="bg-white border border-gray-200 rounded-lg px-2 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold text-gray-900 shadow-sm w-[90px] sm:w-[110px] text-center">09:00 AM</div>
                      <span className="text-[12px] font-medium text-gray-400">to</span>
                      <div className="bg-white border border-gray-200 rounded-lg px-2 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold text-gray-900 shadow-sm w-[90px] sm:w-[110px] text-center">10:00 PM</div>
                    </div>
                    <div className="flex items-center gap-3 w-[120px] justify-between sm:justify-end shrink-0">
                      <span className="text-[12px] font-bold text-gray-900 uppercase sm:hidden">OPEN</span>
                      <div className="w-10 h-5 sm:w-12 sm:h-6 bg-[#C83431] rounded-full relative flex items-center cursor-pointer shadow-inner">
                        <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                      </div>
                      <span className="text-[12px] font-bold text-gray-900 uppercase hidden sm:block">OPEN</span>
                    </div>
                  </div>

                  {/* Tuesday */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-[#F8FAFC] rounded-xl p-4 border border-gray-100 gap-3">
                    <div className="flex items-center gap-3 w-[150px]">
                      <div className="w-2.5 h-2.5 rounded-full bg-[#059669]"></div>
                      <span className="text-[14px] font-bold text-gray-900">Tuesday</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-center sm:justify-start">
                      <div className="bg-white border border-gray-200 rounded-lg px-2 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold text-gray-900 shadow-sm w-[90px] sm:w-[110px] text-center">09:00 AM</div>
                      <span className="text-[12px] font-medium text-gray-400">to</span>
                      <div className="bg-white border border-gray-200 rounded-lg px-2 sm:px-4 py-2 text-[12px] sm:text-[13px] font-bold text-gray-900 shadow-sm w-[90px] sm:w-[110px] text-center">10:00 PM</div>
                    </div>
                    <div className="flex items-center gap-3 w-[120px] justify-between sm:justify-end shrink-0">
                      <span className="text-[12px] font-bold text-gray-900 uppercase sm:hidden">OPEN</span>
                      <div className="w-10 h-5 sm:w-12 sm:h-6 bg-[#C83431] rounded-full relative flex items-center cursor-pointer shadow-inner">
                        <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                      </div>
                      <span className="text-[12px] font-bold text-gray-900 uppercase hidden sm:block">OPEN</span>
                    </div>
                  </div>

                  {/* Wednesday */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-white rounded-xl p-4 border border-transparent opacity-60 gap-3">
                    <div className="flex items-center gap-3 w-[150px]">
                      <div className="w-2.5 h-2.5 rounded-full bg-gray-300"></div>
                      <span className="text-[14px] font-bold text-gray-700">Wednesday</span>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 flex-1 justify-center sm:justify-start">
                      <div className="bg-white border border-transparent rounded-lg px-2 sm:px-4 py-2 text-[12px] sm:text-[13px] font-medium text-gray-300 w-[90px] sm:w-[110px] text-center">09:00 AM</div>
                      <span className="text-[12px] font-medium text-gray-200">to</span>
                      <div className="bg-white border border-transparent rounded-lg px-2 sm:px-4 py-2 text-[12px] sm:text-[13px] font-medium text-gray-300 w-[90px] sm:w-[110px] text-center">10:00 PM</div>
                    </div>
                    <div className="flex items-center gap-3 w-[120px] justify-between sm:justify-end shrink-0">
                      <span className="text-[12px] font-bold text-gray-500 uppercase sm:hidden">CLOSED</span>
                      <div className="w-10 h-5 sm:w-12 sm:h-6 bg-[#E2E8F0] rounded-full relative flex items-center cursor-pointer shadow-inner border border-gray-200">
                        <div className="w-3.5 h-3.5 sm:w-4 sm:h-4 bg-white rounded-full absolute left-1 shadow-sm"></div>
                      </div>
                      <span className="text-[12px] font-bold text-gray-500 uppercase hidden sm:block">CLOSED</span>
                    </div>
                  </div>
                </div>
              </div>

            </div>

            {/* Right Column - Status & Setup */}
            <div className="flex-1 flex flex-col gap-6 w-full lg:w-auto">
              
              {/* Card 4: Current Status */}
              <div className="bg-[#151923] rounded-2xl p-6 shadow-md relative overflow-hidden flex flex-col justify-between h-[200px]">
                <div>
                  <h4 className="text-[10px] font-bold text-gray-400 uppercase tracking-wider mb-2">CURRENT STATUS</h4>
                  <div className="flex items-center justify-between mb-1">
                    <div className="text-[24px] lg:text-[26px] font-bold text-white leading-none">Active & Online</div>
                    <div className="w-10 h-10 rounded-full bg-black/30 border border-white/10 flex items-center justify-center relative shrink-0">
                      <div className="w-3.5 h-3.5 bg-[#059669] rounded-full"></div>
                      <div className="absolute inset-0 bg-[#059669] rounded-full animate-ping opacity-20"></div>
                    </div>
                  </div>
                  <div className="text-[13px] text-gray-400 font-medium">Accepting orders until 10:00 PM</div>
                </div>
                <button className="w-full bg-[#C83431] hover:bg-[#B32B2B] text-white font-bold py-3.5 rounded-xl transition-colors text-[14px] shadow-sm">
                  Go Offline Manually
                </button>
              </div>

              {/* Card 5: Merchant Profile Setup */}
              <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
                <h3 className="text-[15px] font-bold text-gray-900 mb-4">Merchant Profile Setup</h3>
                
                <div className="w-full h-2 bg-[#F1F5F9] rounded-full mb-6 overflow-hidden">
                  <div className="h-full bg-[#C83431] rounded-full" style={{ width: '66%' }}></div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                    <span className="text-[13px] text-gray-600 font-medium">Basic business info</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <CheckCircle2 className="w-5 h-5 text-[#059669] shrink-0" />
                    <span className="text-[13px] text-gray-600 font-medium">Payment integration</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-5 h-5 rounded-full border-2 border-[#C83431] shrink-0"></div>
                    <span className="text-[13px] text-blue-900/60 font-medium">Advanced tax configuration</span>
                  </div>
                </div>
              </div>

              {/* Card 6: Need a Pro Touch? */}
              <div className="bg-[#E0F0FF] rounded-2xl p-6 shadow-sm relative overflow-hidden">
                <div className="absolute right-[-40px] bottom-[-40px] w-32 h-32 bg-blue-200/50 rounded-full blur-xl"></div>
                <div className="absolute right-0 bottom-0 w-24 h-24 bg-blue-300/30 rounded-tl-full"></div>
                
                <Sparkles className="w-6 h-6 text-[#1E3A8A] mb-3 relative z-10" />
                <h3 className="text-[16px] font-bold text-gray-900 mb-2 relative z-10">Need a Pro Touch?</h3>
                <p className="text-[13px] text-blue-900/70 font-medium leading-relaxed mb-4 relative z-10">
                  Our design team can help you curate your menu photography and branding for a truly premium feel.
                </p>
                <a href="#" className="inline-block text-[13px] font-bold text-gray-900 underline underline-offset-4 decoration-2 relative z-10 hover:text-[#C83431] transition-colors">
                  Schedule a Consultation
                </a>
              </div>

            </div>
          </div>
        </div>

        {/* Sticky Bottom Action Bar */}
        <div className="fixed bottom-0 left-0 lg:left-[240px] right-0 bg-white border-t border-gray-100 px-4 lg:px-8 py-4 lg:py-5 flex flex-col sm:flex-row justify-between items-center z-40 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)] gap-4">
          <div className="flex items-center gap-2 text-[11px] lg:text-[12px] font-medium text-blue-900/60 italic w-full sm:w-auto text-center sm:text-left justify-center sm:justify-start">
            <div className="w-4 h-4 rounded-full bg-blue-900/10 flex items-center justify-center shrink-0">
              <Info className="w-3 h-3 text-blue-900/60" />
            </div>
            Changes will be reflected immediately across all customer apps.
          </div>
          <div className="flex items-center gap-4 lg:gap-6 w-full sm:w-auto justify-between sm:justify-end">
            <button className="text-[12px] lg:text-[13px] font-bold text-gray-900 hover:text-gray-600 transition-colors py-2.5">
              Discard Changes
            </button>
            <button className="bg-[#C83431] hover:bg-[#B32B2B] text-white font-bold py-2 lg:py-2.5 px-4 lg:px-6 rounded-lg flex items-center gap-2 transition-colors shadow-sm text-[12px] lg:text-[13px]">
              <Save className="w-4 h-4" />
              Save Changes
            </button>
          </div>
        </div>

      </main>
    </div>
  );
}
