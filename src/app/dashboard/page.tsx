"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Search, Bell, HelpCircle, User, LayoutDashboard, 
  UtensilsCrossed, FileText, Users, Settings, TrendingUp, 
  ArrowRight, Utensils, Receipt, Plus, Menu, X
} from "lucide-react";

export default function Dashboard() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-[#F4F7F9] overflow-hidden font-sans">
      
      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-40 lg:hidden transition-opacity"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}

      {/* Sidebar */}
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
            <Link href="/dashboard" className="flex items-center gap-3 bg-[#C83431] text-white px-4 py-3 rounded-md font-medium transition-colors shadow-sm">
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
            <Link href="/settings" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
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
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto">
        {/* Header */}
        <header className="h-[80px] shrink-0 flex items-center justify-between px-4 lg:px-8 bg-[#F4F7F9] gap-4">
          
          {/* Mobile Menu Button & Search */}
          <div className="flex items-center gap-3 w-full lg:w-auto flex-1">
            <button 
              className="lg:hidden text-gray-600 hover:text-gray-900 p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
            <div className="relative w-full max-w-[400px]">
              <Search className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input 
                type="text" 
                placeholder="Search transactions..." 
                className="w-full bg-white border-none rounded-full py-2.5 pl-11 pr-4 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C83431] shadow-sm"
              />
            </div>
          </div>

          {/* Top Nav Actions */}
          <div className="flex items-center gap-4 lg:gap-6 shrink-0">
            <a href="#" className="hidden sm:block text-sm font-semibold text-[#C83431] relative py-1">
              Live View
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#C83431]"></span>
            </a>
            <button className="text-gray-500 hover:text-gray-700 hidden sm:block">
              <Bell className="w-5 h-5 fill-current" />
            </button>
            <button className="hidden sm:flex w-6 h-6 rounded-full bg-gray-500 text-white items-center justify-center hover:bg-gray-600 font-bold text-sm">
              ?
            </button>
            <div className="w-8 h-8 rounded-full bg-[#1F2937] flex items-center justify-center overflow-hidden border-2 border-transparent shadow-sm relative shrink-0">
              <User className="w-4 h-4 text-white absolute" />
            </div>
          </div>
        </header>

        {/* Dashboard Content */}
        <div className="p-4 lg:p-8 pt-2 flex flex-col gap-6">
          
          {/* Top Row */}
          <div className="flex flex-col xl:flex-row gap-6">
            {/* Welcome Card */}
            <div className="flex-[2] bg-[#C83431] rounded-[24px] overflow-hidden relative shadow-md min-h-[220px]">
              {/* Background Image Area */}
              <div className="absolute right-0 top-0 bottom-0 w-full sm:w-1/2 opacity-20 sm:opacity-100">
                <div className="absolute inset-0 bg-gradient-to-r from-[#C83431] via-[#C83431]/80 to-transparent z-10 hidden sm:block" />
                <Image 
                  src="/chef_cooking_bg.png" 
                  alt="Chef" 
                  fill 
                  className="object-cover sm:opacity-90"
                />
              </div>
              
              <div className="relative z-20 p-6 sm:p-10 flex flex-col h-full justify-center">
                <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">Welcome back, Chef</h2>
                <p className="text-white/90 text-sm max-w-md leading-relaxed mb-6 sm:mb-8">
                  Kouwwa is buzzing today. Your evening tasting menu is trending with a 15% increase in engagement.
                </p>
                <div>
                  <span className="inline-block bg-white/20 text-white text-xs font-semibold px-4 py-2 rounded-full backdrop-blur-sm">
                    Peak Hours: 19:00 - 21:00
                  </span>
                </div>
              </div>
            </div>

            {/* Right Side Stats */}
            <div className="flex-1 flex flex-col sm:flex-row xl:flex-col gap-6">
              {/* Today's Sales */}
              <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-center flex-1 w-full">
                <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2">TODAY'S SALES</h3>
                <div className="text-[28px] sm:text-[32px] font-bold text-gray-900 mb-2 truncate">$4,829.50</div>
                <div className="flex items-center text-emerald-500 text-sm font-semibold">
                  <TrendingUp className="w-4 h-4 mr-1 shrink-0" />
                  +12.4% from yesterday
                </div>
              </div>

              {/* Total Orders */}
              <div className="bg-white rounded-[24px] p-6 shadow-sm flex flex-col justify-center flex-1 relative overflow-hidden w-full">
                <div className="absolute -right-4 -bottom-4 text-gray-50 opacity-50">
                  <Utensils className="w-24 h-24 sm:w-32 sm:h-32" />
                </div>
                <h3 className="text-xs font-bold text-gray-400 tracking-wider uppercase mb-2 relative z-10">TOTAL ORDERS</h3>
                <div className="text-[28px] sm:text-[32px] font-bold text-gray-900 mb-2 relative z-10">142</div>
                <div className="flex items-center text-[#C83431] text-sm font-semibold relative z-10">
                  <UtensilsCrossed className="w-4 h-4 mr-1 shrink-0" />
                  12 Pending Actions
                </div>
              </div>
            </div>
          </div>

          {/* Middle Row */}
          <div className="flex flex-col xl:flex-row gap-6 min-h-[380px]">
            {/* Revenue Trends */}
            <div className="flex-[2] bg-white rounded-[24px] p-6 sm:p-8 shadow-sm flex flex-col">
              <div className="flex flex-col sm:flex-row justify-between items-start mb-6 gap-4">
                <div>
                  <h3 className="text-[17px] font-bold text-gray-900 mb-1">Revenue Trends</h3>
                  <p className="text-xs text-gray-500 font-medium">Hourly activity overview for Kouwwa</p>
                </div>
                <div className="flex bg-[#F8FAFC] rounded-full p-1 border border-gray-100 shrink-0">
                  <button className="bg-[#C83431] text-white text-[11px] font-bold px-4 py-1.5 rounded-full shadow-sm">Daily</button>
                  <button className="text-gray-500 text-[11px] font-bold px-4 py-1.5 rounded-full hover:bg-gray-200 transition-colors">Weekly</button>
                </div>
              </div>
              
              {/* Chart Area */}
              <div className="flex-1 flex flex-col justify-end relative mt-6 h-[200px] sm:h-auto overflow-hidden">
                <div className="flex items-end justify-between h-full w-full gap-1 sm:gap-2">
                  {[
                    { h: '30%', label: '10:00' },
                    { h: '45%', label: '' },
                    { h: '40%', label: '12:00' },
                    { h: '55%', label: '' },
                    { h: '70%', label: '14:00' },
                    { h: '85%', label: '' },
                    { h: '100%', label: '16:00', isPeak: true },
                    { h: '80%', label: '' },
                    { h: '60%', label: '18:00' },
                    { h: '45%', label: '' },
                    { h: '35%', label: '20:00' },
                    { h: '25%', label: '' },
                    { h: '15%', label: '22:00' },
                  ].map((bar, i) => (
                    <div key={i} className="flex flex-col items-center justify-end h-full w-full group relative">
                      {bar.isPeak ? (
                        <div className="w-full sm:w-[50%] max-w-[28px] bg-[#C83431] rounded-t-sm sm:rounded-t-lg relative transition-all" style={{ height: bar.h }}>
                          <div className="hidden sm:flex absolute -top-12 left-1/2 -translate-x-1/2 bg-[#1A1F2C] text-white text-[11px] font-bold py-2 px-3 rounded-lg whitespace-nowrap shadow-xl items-center gap-2 z-10 after:content-[''] after:absolute after:top-full after:left-1/2 after:-translate-x-1/2 after:border-4 after:border-transparent after:border-t-[#1A1F2C]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#C83431]"></span>
                            $1,240
                          </div>
                        </div>
                      ) : (
                        <div className="w-full sm:w-[50%] max-w-[28px] bg-[#F1F5F9] group-hover:bg-[#E2E8F0] rounded-t-sm sm:rounded-t-lg transition-all" style={{ height: bar.h }}></div>
                      )}
                      <div className="h-6 sm:h-8 mt-2 sm:mt-3 flex items-center justify-center w-full">
                        <span className="text-[9px] sm:text-[11px] font-semibold text-gray-400 hidden sm:block">{bar.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side Stats */}
            <div className="flex-1 flex flex-col sm:flex-row xl:flex-col gap-6">
              {/* Average Ticket */}
              <div className="bg-[#3A506B] rounded-[24px] p-6 shadow-sm flex flex-col justify-center h-auto sm:h-[140px] flex-1 shrink-0 relative overflow-hidden text-white">
                <div className="absolute right-6 top-1/2 -translate-y-1/2 opacity-20 hidden sm:block">
                  <Receipt className="w-16 h-16" />
                </div>
                <h3 className="text-[11px] font-bold text-blue-200/80 tracking-wider uppercase mb-1.5 relative z-10">AVERAGE TICKET</h3>
                <div className="text-[34px] font-bold mb-1 relative z-10 leading-none">$34.01</div>
                <div className="text-white/90 text-xs font-semibold relative z-10 mt-1">
                  +5% per guest
                </div>
              </div>

              {/* Payment Split */}
              <div className="bg-[#F4F6F8] rounded-[24px] p-6 shadow-sm flex flex-col justify-between flex-1">
                <h3 className="text-[15px] font-bold text-gray-900 mb-4 sm:mb-2">Payment Split</h3>
                
                <div className="flex flex-col justify-center gap-4 sm:gap-5 flex-1">
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-2">
                      <span className="text-gray-600">Mobile Money</span>
                      <span className="text-[#C83431]">72%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-[#C83431] h-2.5 rounded-full" style={{ width: '72%' }}></div>
                    </div>
                  </div>
                  
                  <div>
                    <div className="flex justify-between text-xs font-bold mb-2">
                      <span className="text-gray-600">Cash</span>
                      <span className="text-[#3A506B]">28%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                      <div className="bg-[#3A506B] h-2.5 rounded-full" style={{ width: '28%' }}></div>
                    </div>
                  </div>
                </div>

                <button className="w-full mt-6 sm:mt-4 bg-[#3A506B] hover:bg-[#2C3E50] text-white text-[13px] font-bold py-3.5 rounded-full transition-colors flex items-center justify-center gap-2">
                  View Payout Details <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Row */}
          <div className="bg-white rounded-[24px] p-4 sm:p-6 shadow-sm">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-2">
              <h3 className="text-lg font-bold text-gray-900">Menu Performance Highlights</h3>
              <a href="#" className="text-[#C83431] text-sm font-bold hover:underline flex items-center">
                View All Items <span className="ml-1">&rsaquo;</span>
              </a>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {/* Item 1 */}
              <div className="flex items-center gap-4 p-3 sm:p-0 bg-gray-50 sm:bg-transparent rounded-xl">
                <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0 shadow-sm border border-gray-100">
                  <Image src="/salmon_bowl.png" alt="Smoked Salmon Zen Bowl" fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 leading-tight">Smoked Salmon Zen Bowl</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-medium">42 Orders</span>
                    <span className="bg-emerald-100 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      +15%
                    </span>
                  </div>
                </div>
              </div>

              {/* Item 2 */}
              <div className="flex items-center gap-4 p-3 sm:p-0 bg-gray-50 sm:bg-transparent rounded-xl">
                <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0 shadow-sm border border-gray-100">
                  <Image src="/truffle_flatbread.png" alt="Wild Truffle Flatbread" fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 leading-tight">Wild Truffle Flatbread</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-medium">38 Orders</span>
                    <span className="bg-amber-100 text-amber-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      Steady
                    </span>
                  </div>
                </div>
              </div>

              {/* Item 3 */}
              <div className="flex items-center gap-4 p-3 sm:p-0 bg-gray-50 sm:bg-transparent rounded-xl">
                <div className="w-16 h-16 rounded-xl overflow-hidden relative shrink-0 shadow-sm border border-gray-100">
                  <Image src="/cocoa_mousse.png" alt="Dark Cocoa Mousse Ganache" fill className="object-cover" />
                </div>
                <div>
                  <h4 className="font-bold text-gray-900 text-sm mb-1 leading-tight">Dark Cocoa Mousse Ganache</h4>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500 font-medium">31 Orders</span>
                    <span className="bg-emerald-100 text-emerald-600 text-[10px] font-bold px-2 py-0.5 rounded-full">
                      +22%
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
