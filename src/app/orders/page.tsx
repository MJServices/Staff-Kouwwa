"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Search, Bell, HelpCircle, User, LayoutDashboard, 
  UtensilsCrossed, FileText, Users, Settings, Plus,
  Download, MoreVertical, CreditCard, Smartphone, Banknote,
  ChevronLeft, ChevronRight, Activity, SlidersHorizontal, Menu, X
} from "lucide-react";

export default function Orders() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  return (
    <div className="flex h-screen bg-white overflow-hidden font-sans text-gray-900">
      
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
            <Link href="/dashboard" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
              <LayoutDashboard className="w-5 h-5" />
              Overview
            </Link>
            <Link href="/menu" className="flex items-center gap-3 text-gray-400 hover:text-white hover:bg-white/5 px-4 py-3 rounded-md font-medium transition-colors">
              <UtensilsCrossed className="w-5 h-5" />
              Menu
            </Link>
            <Link href="/orders" className="flex items-center gap-3 bg-[#C83431] text-white px-4 py-3 rounded-md font-medium transition-colors shadow-sm">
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
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto bg-[#F8FAFC]">
        {/* Header */}
        <header className="h-[80px] shrink-0 flex items-center justify-between px-4 lg:px-8 bg-white border-b border-gray-100 gap-4">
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
                placeholder="Search orders..." 
                className="w-full bg-[#F1F5F9] border-none rounded-full py-2.5 pl-11 pr-4 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-[#C83431] shadow-inner transition-all"
              />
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
            <div className="w-[1px] h-6 bg-gray-200 hidden sm:block"></div>
            <button className="hidden sm:block bg-[#C83431] text-white px-5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider shadow-sm hover:bg-[#B32B2B] transition-colors">
              LIVE VIEW
            </button>
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shadow-sm relative ml-0 sm:ml-2">
              <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                <User className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Orders Content */}
        <div className="p-4 lg:p-10 flex flex-col max-w-[1400px] w-full mx-auto relative">
          
          {/* Decorative side element */}
          <div className="hidden lg:block absolute right-0 top-16 w-6 h-20 bg-blue-100 rounded-l-full"></div>

          {/* Page Title & Actions */}
          <div className="mb-6 lg:mb-8">
            <div className="flex items-center gap-2 mb-3">
              <span className="text-[10px] font-bold text-blue-500 uppercase tracking-wider">ADMIN</span>
              <span className="text-[10px] text-gray-400">›</span>
              <span className="text-[10px] font-bold text-[#C83431] uppercase tracking-wider">ORDER HISTORY</span>
            </div>
            <div className="flex flex-col lg:flex-row justify-between items-start gap-4">
              <div className="max-w-xl">
                <h2 className="text-[28px] lg:text-[34px] font-bold text-gray-900 tracking-tight mb-2 leading-none">Culinary Transactions</h2>
                <p className="text-[#4A657A] text-[14px] lg:text-[15px] leading-relaxed">
                  Review and manage the journey of every sensory experience.
                </p>
              </div>
              <div className="flex bg-white rounded-full p-1 shadow-sm border border-gray-100 relative z-10 w-full lg:w-auto overflow-x-auto hide-scrollbar">
                <button className="bg-[#C83431] text-white text-[12px] lg:text-[13px] font-bold px-4 lg:px-6 py-2 lg:py-2.5 rounded-full shadow-md flex items-center gap-2 shrink-0 whitespace-nowrap">
                  <SlidersHorizontal className="w-4 h-4" /> All Orders
                </button>
                <button className="text-gray-500 text-[12px] lg:text-[13px] font-bold px-4 lg:px-6 py-2 lg:py-2.5 rounded-full hover:bg-gray-50 transition-colors shrink-0 whitespace-nowrap">Pending</button>
                <button className="text-gray-500 text-[12px] lg:text-[13px] font-bold px-4 lg:px-6 py-2 lg:py-2.5 rounded-full hover:bg-gray-50 transition-colors shrink-0 whitespace-nowrap">Completed</button>
                <button className="text-gray-500 text-[12px] lg:text-[13px] font-bold px-4 lg:px-6 py-2 lg:py-2.5 rounded-full hover:bg-gray-50 transition-colors shrink-0 whitespace-nowrap">Refunded</button>
              </div>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            {/* Table Header area */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 lg:p-6 border-b border-gray-100 gap-4">
              <h3 className="text-[18px] font-bold text-gray-900">Detailed Log</h3>
              <div className="flex items-center gap-4 lg:gap-6">
                <div className="flex items-center">
                  <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-emerald-500 border-2 border-white flex items-center justify-center -mr-2 relative z-20 shadow-sm">
                    <User className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                  </div>
                  <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-blue-500 border-2 border-white flex items-center justify-center -mr-2 relative z-10 shadow-sm">
                    <User className="w-3 h-3 lg:w-4 lg:h-4 text-white" />
                  </div>
                  <div className="w-7 h-7 lg:w-8 lg:h-8 rounded-full bg-[#E2E8F0] border-2 border-white flex items-center justify-center text-[9px] lg:text-[10px] font-bold text-blue-500 shadow-sm z-0">
                    +24
                  </div>
                </div>
                <button className="text-[#C83431] text-[12px] lg:text-[13px] font-bold flex items-center gap-1.5 hover:underline transition-all whitespace-nowrap">
                  <Download className="w-4 h-4" /> Export CSV
                </button>
              </div>
            </div>

            {/* Table Content with horizontal scroll on mobile */}
            <div className="overflow-x-auto w-full">
              <div className="min-w-[1000px]">
                {/* Table Columns */}
                <div className="grid grid-cols-12 gap-4 px-6 py-4 bg-[#F8FAFC] border-b border-gray-100">
                  <div className="col-span-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">ORDER ID</div>
                  <div className="col-span-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">DATE & TIME</div>
                  <div className="col-span-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">CUSTOMER</div>
                  <div className="col-span-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">AMOUNT</div>
                  <div className="col-span-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">PAYMENT</div>
                  <div className="col-span-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">STATUS</div>
                  <div className="col-span-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-end">ACTIONS</div>
                </div>

                {/* Table Body */}
                <div className="flex flex-col">
                  
                  {/* Row 1 */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-2">
                      <div className="text-[14px] font-bold text-gray-900 mb-0.5">#SG-</div>
                      <div className="text-[14px] font-bold text-gray-900">92841</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[13px] text-gray-900 font-medium mb-0.5">Oct 24, 2023</div>
                      <div className="text-[12px] text-gray-400">19:42 PM</div>
                    </div>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#EFF6FF] text-[#1E3A8A] flex items-center justify-center text-xs font-bold shrink-0">AL</div>
                      <div>
                        <div className="text-[14px] font-bold text-gray-900 mb-0.5">Alessandro L.</div>
                        <div className="text-[12px] text-gray-400">ale.l@luxury.it</div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="text-[15px] font-bold text-[#C83431]">$412.50</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-[#3A506B]" />
                      <div className="text-[12px] font-medium text-[#3A506B] leading-tight">Amex<br/><span className="text-gray-400">**** 1002</span></div>
                    </div>
                    <div className="col-span-1">
                      <span className="inline-flex items-center justify-center bg-[#ECFDF5] text-[#059669] text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                        Fulfillment
                      </span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-2">
                      <div className="text-[14px] font-bold text-gray-900 mb-0.5">#SG-</div>
                      <div className="text-[14px] font-bold text-gray-900">92840</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[13px] text-gray-900 font-medium mb-0.5">Oct 24, 2023</div>
                      <div className="text-[12px] text-gray-400">18:15 PM</div>
                    </div>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F1F5F9] text-[#64748B] flex items-center justify-center text-xs font-bold shrink-0">SM</div>
                      <div>
                        <div className="text-[14px] font-bold text-gray-900 mb-0.5">Sarah Miller</div>
                        <div className="text-[12px] text-gray-400">sarah@design.co</div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="text-[15px] font-bold text-[#C83431]">$184.20</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <Smartphone className="w-5 h-5 text-[#3A506B]" />
                      <div className="text-[12px] font-medium text-[#3A506B] leading-tight">Apple Pay</div>
                    </div>
                    <div className="col-span-1">
                      <span className="inline-flex items-center justify-center bg-[#EFF6FF] text-[#1E3A8A] text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider text-center">
                        IN<br/>PREPARATION
                      </span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-2">
                      <div className="text-[14px] font-bold text-gray-900 mb-0.5">#SG-</div>
                      <div className="text-[14px] font-bold text-gray-900">92839</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[13px] text-gray-900 font-medium mb-0.5">Oct 24, 2023</div>
                      <div className="text-[12px] text-gray-400">17:30 PM</div>
                    </div>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F1F5F9] text-[#64748B] flex items-center justify-center text-xs font-bold shrink-0">RK</div>
                      <div>
                        <div className="text-[14px] font-bold text-gray-900 mb-0.5">Robert King</div>
                        <div className="text-[12px] text-gray-400">r.king@gmail.com</div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="text-[15px] font-bold text-[#C83431]">$95.00</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <Banknote className="w-5 h-5 text-emerald-600" />
                      <div className="text-[12px] font-medium text-[#3A506B] leading-tight">Cash</div>
                    </div>
                    <div className="col-span-1">
                      <span className="inline-flex items-center justify-center bg-[#ECFDF5] text-[#059669] text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                        Completed
                      </span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-2">
                      <div className="text-[14px] font-bold text-gray-900 mb-0.5">#SG-</div>
                      <div className="text-[14px] font-bold text-gray-900">92838</div>
                    </div>
                    <div className="col-span-2">
                      <div className="text-[13px] text-gray-900 font-medium mb-0.5">Oct 23, 2023</div>
                      <div className="text-[12px] text-gray-400">21:10 PM</div>
                    </div>
                    <div className="col-span-3 flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-[#F1F5F9] text-[#64748B] flex items-center justify-center text-xs font-bold shrink-0">JW</div>
                      <div>
                        <div className="text-[14px] font-bold text-gray-900 mb-0.5">James White</div>
                        <div className="text-[12px] text-gray-400">j.white@tech.io</div>
                      </div>
                    </div>
                    <div className="col-span-1">
                      <div className="text-[15px] font-bold text-[#C83431]">$1,240.00</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-[#3A506B]" />
                      <div className="text-[12px] font-medium text-[#3A506B] leading-tight">Visa <span className="text-gray-400">**** 8841</span></div>
                    </div>
                    <div className="col-span-1">
                      <span className="inline-flex items-center justify-center bg-[#FEF2F2] text-[#EF4444] text-[9px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider">
                        Cancelled
                      </span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-gray-400 hover:text-gray-600 p-2 rounded-lg transition-colors">
                        <MoreVertical className="w-5 h-5" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Pagination footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 lg:px-8 py-5 bg-[#F8FAFC] border-t border-gray-100 gap-4">
              <span className="text-[13px] text-blue-900/60 font-medium tracking-wide text-center sm:text-left">Showing 1-10 of 2,481 records</span>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors shadow-sm bg-white">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 rounded-md bg-[#C83431] text-white flex items-center justify-center text-sm font-bold shadow-sm">
                  1
                </button>
                <button className="w-8 h-8 rounded-md border border-transparent flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-sm font-bold">
                  2
                </button>
                <button className="w-8 h-8 rounded-md border border-transparent flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-sm font-bold">
                  3
                </button>
                <button className="w-8 h-8 rounded-md border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm bg-white">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
            
            {/* Card 1: Weekly Volume */}
            <div className="bg-[#4A657A] rounded-2xl p-6 relative overflow-hidden shadow-sm flex flex-col h-[220px]">
              <div className="mb-4">
                <Activity className="w-6 h-6 text-blue-200 mb-3" />
                <h4 className="text-[17px] font-bold text-white mb-1">Weekly Volume</h4>
                <p className="text-[13px] text-blue-100/70 font-medium pr-8 leading-snug">Highest performance observed on weekends.</p>
              </div>
              
              <div className="flex-1 flex items-end justify-between gap-2 sm:gap-3 px-1">
                <div className="w-full bg-white/20 rounded-t-sm h-[30%] hover:bg-white/30 transition-colors"></div>
                <div className="w-full bg-white/20 rounded-t-sm h-[45%] hover:bg-white/30 transition-colors"></div>
                <div className="w-full bg-white/20 rounded-t-sm h-[65%] hover:bg-white/30 transition-colors"></div>
                <div className="w-full bg-white/20 rounded-t-sm h-[60%] hover:bg-white/30 transition-colors"></div>
                <div className="w-full bg-white/20 rounded-t-sm h-[80%] hover:bg-white/30 transition-colors"></div>
                <div className="w-full bg-[#C83431] rounded-t-sm h-[35%] shadow-sm relative group"></div>
                <div className="w-full bg-white/20 rounded-t-sm h-[25%] hover:bg-white/30 transition-colors"></div>
              </div>
            </div>

            {/* Card 2: Average Order Value */}
            <div className="bg-[#F4F6F8] rounded-2xl p-6 relative overflow-hidden shadow-sm border border-gray-100 flex flex-col justify-between h-[220px]">
              <div>
                <h4 className="text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-3">AVERAGE ORDER VALUE</h4>
                <div className="flex items-end gap-3">
                  <div className="text-[32px] sm:text-[36px] font-bold text-gray-900 leading-none">$142.12</div>
                  <div className="text-[13px] font-bold text-emerald-600 mb-1">↑ 12%</div>
                </div>
              </div>
              
              <div className="mb-2 mt-auto">
                <div className="flex justify-between text-[11px] font-bold text-blue-900/60 mb-2">
                  <span>Fulfillment Rate</span>
                  <span className="text-gray-900">98.4%</span>
                </div>
                <div className="w-full h-2 bg-[#E2E8F0] rounded-full overflow-hidden">
                  <div className="h-2 bg-[#059669] rounded-full" style={{ width: '98.4%' }}></div>
                </div>
              </div>
            </div>

            {/* Card 3: Kitchen Performance */}
            <div className="bg-[#EBEBEB] rounded-2xl p-6 relative overflow-hidden shadow-sm flex flex-col h-[220px] md:col-span-2 lg:col-span-1">
              <Image 
                src="/kitchen_performance_bg.png" 
                alt="Background" 
                fill 
                className="object-cover opacity-80 z-0"
              />
              <button className="absolute top-5 right-5 w-11 h-11 bg-[#C83431] rounded-full flex items-center justify-center shadow-md text-white hover:bg-[#B32B2B] transition-colors z-20">
                <Plus className="w-5 h-5" />
              </button>
              
              <div className="relative z-10 flex-1">
                <h4 className="text-[10px] font-bold text-[#C83431] uppercase tracking-wider mb-2">KITCHEN PERFORMANCE</h4>
                <p className="text-[15px] sm:text-[17px] font-medium text-gray-900 leading-tight pr-12 max-w-[85%]">
                  Current orders in preparation are ahead of schedule.
                </p>
              </div>

              <div className="relative z-10 mt-auto">
                <button className="border-2 border-[#C83431] rounded-full px-6 py-2 text-[13px] font-bold text-[#C83431] hover:bg-[#C83431] hover:text-white transition-colors bg-white/50 backdrop-blur-sm self-start">
                  View Live Stats
                </button>
              </div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
