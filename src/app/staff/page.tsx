"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Search, Bell, HelpCircle, User, LayoutDashboard, 
  UtensilsCrossed, FileText, Users, Settings, Plus,
  Filter, Download, Sparkles, ChevronLeft, ChevronRight,
  Utensils, AlertCircle, Menu, X
} from "lucide-react";

export default function Staff() {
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
            <Link href="/staff" className="flex items-center gap-3 bg-[#C83431] text-white px-4 py-3 rounded-md font-medium transition-colors shadow-sm">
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
      <main className="flex-1 flex flex-col min-w-0 overflow-y-auto relative bg-[#F8FAFC]">
        
        {/* Header */}
        <header className="h-[80px] shrink-0 flex items-center justify-between px-4 lg:px-8 bg-white border-b border-gray-100 sticky top-0 z-40 gap-4">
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
                placeholder="Search staff members..." 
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
            <div className="w-[1px] h-6 bg-gray-200 mx-0 sm:mx-2 hidden sm:block"></div>
            <div className="flex items-center gap-3">
              <div className="text-right hidden sm:block">
                <div className="text-[13px] font-bold text-gray-900 leading-tight">Julian Vane</div>
                <div className="text-[11px] text-gray-500 font-medium">General Manager</div>
              </div>
              <div className="w-8 h-8 lg:w-10 lg:h-10 rounded-full bg-[#1A1F2C] flex items-center justify-center overflow-hidden shadow-sm relative shrink-0">
                <User className="w-4 h-4 lg:w-5 lg:h-5 text-gray-400" />
              </div>
            </div>
          </div>
        </header>

        {/* Staff Content */}
        <div className="p-4 lg:p-8 pb-4 flex flex-col max-w-[1400px] w-full mx-auto relative flex-1">
          
          {/* Page Title & Actions */}
          <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 lg:mb-8 mt-2 gap-4">
            <div>
              <h2 className="text-[28px] lg:text-[32px] font-bold text-gray-900 tracking-tight mb-1 lg:mb-2 leading-none">Staff Management</h2>
              <p className="text-[#4A657A] text-[14px] lg:text-[15px] font-medium">
                Manage your kitchen and floor teams with precision.
              </p>
            </div>
            <button className="w-full sm:w-auto bg-[#C83431] hover:bg-[#B32B2B] text-white font-bold py-2.5 px-6 rounded-full flex items-center justify-center gap-2 transition-colors shadow-md text-[13px]">
              <Plus className="w-4 h-4" />
              Add New Staff
            </button>
          </div>

          {/* Top Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6 mb-6 lg:mb-8">
            
            {/* TOTAL STAFF */}
            <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-sm relative overflow-hidden h-[120px] flex flex-col justify-center">
              <div className="absolute right-0 top-0 w-24 h-24 bg-[#FEF2F2] rounded-bl-full opacity-50 -mr-4 -mt-4"></div>
              <h3 className="text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2 relative z-10">TOTAL STAFF</h3>
              <div className="flex items-end gap-3 relative z-10">
                <div className="text-[32px] lg:text-[36px] font-bold text-gray-900 leading-none">24</div>
                <div className="text-[12px] font-bold text-emerald-600 mb-1 flex items-center">↑ 12%</div>
              </div>
            </div>

            {/* CURRENTLY ON SHIFT */}
            <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-sm relative overflow-hidden h-[120px] flex flex-col justify-center">
              <div className="absolute right-0 top-0 w-24 h-24 bg-[#ECFDF5] rounded-bl-full opacity-50 -mr-4 -mt-4"></div>
              <h3 className="text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2 relative z-10">CURRENTLY ON SHIFT</h3>
              <div className="flex items-center gap-3 relative z-10">
                <div className="text-[32px] lg:text-[36px] font-bold text-gray-900 leading-none">12</div>
                <span className="bg-[#ECFDF5] text-[#059669] text-[9px] font-bold px-2 py-0.5 rounded uppercase tracking-wider">LIVE</span>
              </div>
            </div>

            {/* PENDING APPROVALS */}
            <div className="bg-white rounded-[20px] p-5 lg:p-6 shadow-sm relative overflow-hidden h-[120px] flex flex-col justify-center">
              <div className="absolute right-0 top-0 w-24 h-24 bg-[#FEF2F2] rounded-bl-full opacity-50 -mr-4 -mt-4"></div>
              <h3 className="text-[11px] font-bold text-blue-900/60 uppercase tracking-wider mb-2 relative z-10">PENDING APPROVALS</h3>
              <div className="flex items-center gap-3 relative z-10">
                <div className="text-[32px] lg:text-[36px] font-bold text-gray-900 leading-none">02</div>
                <span className="text-[#C83431] text-[11px] font-bold flex items-center gap-1">
                  <AlertCircle className="w-3 h-3 fill-current text-white" /> Urgent
                </span>
              </div>
            </div>

          </div>

          {/* Table Container */}
          <div className="bg-white rounded-[20px] shadow-sm overflow-hidden mb-8 w-full">
            {/* Table Header area */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 lg:p-6 border-b border-gray-100 gap-4">
              <h3 className="text-[18px] font-bold text-gray-900">Active Directory</h3>
              <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
                <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md text-[13px] font-bold text-gray-600 hover:bg-gray-50 shadow-sm transition-colors flex">
                  <Filter className="w-3.5 h-3.5" /> Filter
                </button>
                <button className="flex-1 sm:flex-none items-center justify-center gap-2 px-4 py-2 bg-white border border-gray-200 rounded-md text-[13px] font-bold text-gray-600 hover:bg-gray-50 shadow-sm transition-colors flex">
                  <Download className="w-3.5 h-3.5" /> Export
                </button>
              </div>
            </div>

            <div className="overflow-x-auto w-full">
              <div className="min-w-[800px]">
                {/* Table Columns */}
                <div className="grid grid-cols-12 gap-4 px-6 py-4 border-b border-gray-100 bg-[#FAFAFA]">
                  <div className="col-span-4 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">STAFF MEMBER</div>
                  <div className="col-span-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">ROLE</div>
                  <div className="col-span-3 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">CONTACT INFO</div>
                  <div className="col-span-2 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center">STATUS</div>
                  <div className="col-span-1 text-[10px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-end">ACTIONS</div>
                </div>

                {/* Table Body */}
                <div className="flex flex-col">
                  
                  {/* Row 1: Elena Rossi */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-4 flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-[#2D3748] flex items-center justify-center overflow-hidden">
                          <User className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 lg:w-3.5 lg:h-3.5 bg-[#059669] border-2 border-white rounded-full z-10"></div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-0.5 truncate">Elena Rossi</div>
                        <div className="text-[11px] lg:text-[12px] font-medium text-gray-400 truncate">Emp ID: #SG-9021</div>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#F1F5F9] text-[#475569] text-[9px] lg:text-[10px] font-bold px-2 lg:px-3 py-1 lg:py-1.5 rounded-full whitespace-nowrap">
                        Executive Chef
                      </span>
                    </div>
                    <div className="col-span-3 min-w-0">
                      <div className="text-[11px] lg:text-[12px] font-medium text-gray-600 mb-0.5 truncate">elena.r@gastronome.com</div>
                      <div className="text-[10px] lg:text-[11px] text-gray-400 truncate">+1 555-0129</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#059669]"></div>
                      <span className="text-[11px] lg:text-[12px] font-bold text-[#059669]">On Shift</span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                    </div>
                  </div>

                  {/* Row 2: Marcus Sterling */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-4 flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-[#E2E8F0] flex items-center justify-center overflow-hidden">
                          <User className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 lg:w-3.5 lg:h-3.5 bg-gray-300 border-2 border-white rounded-full z-10"></div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-0.5 truncate">Marcus Sterling</div>
                        <div className="text-[11px] lg:text-[12px] font-medium text-gray-400 truncate">Emp ID: #SG-8842</div>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#ECFDF5] text-[#059669] text-[9px] lg:text-[10px] font-bold px-2 lg:px-3 py-1 lg:py-1.5 rounded-full whitespace-nowrap">
                        Floor Manager
                      </span>
                    </div>
                    <div className="col-span-3 min-w-0">
                      <div className="text-[11px] lg:text-[12px] font-medium text-gray-600 mb-0.5 truncate">m.sterling@gastronome.com</div>
                      <div className="text-[10px] lg:text-[11px] text-gray-400 truncate">+1 555-0144</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-gray-300"></div>
                      <span className="text-[11px] lg:text-[12px] font-bold text-gray-400">Off Shift</span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                    </div>
                  </div>

                  {/* Row 3: Sarah Jenkins */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-4 flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-[#CBD5E1] flex items-center justify-center overflow-hidden">
                          <User className="w-5 h-5 lg:w-6 lg:h-6 text-gray-500" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 lg:w-3.5 lg:h-3.5 bg-[#059669] border-2 border-white rounded-full z-10"></div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-0.5 truncate">Sarah Jenkins</div>
                        <div className="text-[11px] lg:text-[12px] font-medium text-gray-400 truncate">Emp ID: #SG-7719</div>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#FEF2F2] text-[#EF4444] text-[9px] lg:text-[10px] font-bold px-2 lg:px-3 py-1 lg:py-1.5 rounded-full whitespace-nowrap">
                        Wait Staff
                      </span>
                    </div>
                    <div className="col-span-3 min-w-0">
                      <div className="text-[11px] lg:text-[12px] font-medium text-gray-600 mb-0.5 truncate">s.jenkins@gastronome.com</div>
                      <div className="text-[10px] lg:text-[11px] text-gray-400 truncate">+1 555-0182</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#059669]"></div>
                      <span className="text-[11px] lg:text-[12px] font-bold text-[#059669]">On Shift</span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                    </div>
                  </div>

                  {/* Row 4: David Chen */}
                  <div className="grid grid-cols-12 gap-4 px-6 py-5 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-4 flex items-center gap-4">
                      <div className="relative shrink-0">
                        <div className="w-10 h-10 lg:w-12 lg:h-12 rounded-lg bg-[#334155] flex items-center justify-center overflow-hidden">
                          <User className="w-5 h-5 lg:w-6 lg:h-6 text-gray-400" />
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-3 h-3 lg:w-3.5 lg:h-3.5 bg-[#059669] border-2 border-white rounded-full z-10"></div>
                      </div>
                      <div className="min-w-0">
                        <div className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-0.5 truncate">David Chen</div>
                        <div className="text-[11px] lg:text-[12px] font-medium text-gray-400 truncate">Emp ID: #SG-6650</div>
                      </div>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#F1F5F9] text-[#475569] text-[9px] lg:text-[10px] font-bold px-2 lg:px-3 py-1 lg:py-1.5 rounded-full whitespace-nowrap">
                        Cashier
                      </span>
                    </div>
                    <div className="col-span-3 min-w-0">
                      <div className="text-[11px] lg:text-[12px] font-medium text-gray-600 mb-0.5 truncate">d.chen@gastronome.com</div>
                      <div className="text-[10px] lg:text-[11px] text-gray-400 truncate">+1 555-0105</div>
                    </div>
                    <div className="col-span-2 flex items-center gap-2">
                      <div className="w-1.5 h-1.5 lg:w-2 lg:h-2 rounded-full bg-[#059669]"></div>
                      <span className="text-[11px] lg:text-[12px] font-bold text-[#059669]">On Shift</span>
                    </div>
                    <div className="col-span-1 flex justify-end">
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Pagination footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 py-5 bg-[#FAFAFA] border-t border-gray-100 gap-4">
              <span className="text-[12px] lg:text-[13px] text-[#64748B] font-bold text-center">Showing 4 of 24 staff members</span>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 rounded-md bg-[#C83431] text-white flex items-center justify-center text-sm font-bold shadow-sm">
                  1
                </button>
                <button className="w-8 h-8 rounded-md flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-sm font-bold">
                  2
                </button>
                <button className="w-8 h-8 rounded-md flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-sm font-bold">
                  3
                </button>
                <button className="w-8 h-8 flex items-center justify-center text-gray-400 hover:text-gray-600 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Banner */}
          <div className="bg-[#3A5469] rounded-[24px] p-6 lg:p-10 relative overflow-hidden shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between mt-4 gap-8">
            <div className="max-w-[500px]">
              <Sparkles className="w-6 h-6 text-blue-200 mb-4" />
              <h3 className="text-[24px] lg:text-[28px] font-bold text-white mb-3 tracking-tight">Optimize Your Rosters</h3>
              <p className="text-[14px] lg:text-[15px] text-blue-100/80 leading-relaxed mb-6">
                Automate your shift management based on historical booking data. Ensure your kitchen is perfectly staffed for the weekend rush.
              </p>
              <button className="bg-white hover:bg-gray-50 text-[#1E293B] font-bold py-3 px-8 rounded-full transition-colors shadow-sm text-[13px] lg:text-[14px] w-full sm:w-auto">
                Explore Insights
              </button>
            </div>
            
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full lg:w-auto">
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 lg:p-6 border border-white/10 min-w-[160px] lg:min-w-[180px] flex-1">
                <h4 className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-2 lg:mb-3">KITCHEN EFFICIENCY</h4>
                <div className="text-[28px] lg:text-[32px] font-bold text-white leading-none">94%</div>
              </div>
              <div className="bg-white/10 backdrop-blur-md rounded-xl p-5 lg:p-6 border border-white/10 min-w-[160px] lg:min-w-[180px] flex-1">
                <h4 className="text-[10px] font-bold text-white/60 uppercase tracking-wider mb-2 lg:mb-3">OVERTIME ALERTS</h4>
                <div className="text-[28px] lg:text-[32px] font-bold text-white leading-none">0</div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <footer className="mt-12 lg:mt-16 mb-8 flex flex-col md:flex-row items-center justify-between px-2 gap-4">
            <div className="flex items-center gap-2">
              <Utensils className="w-4 h-4 lg:w-5 lg:h-5 text-[#C83431]" />
              <span className="text-[11px] lg:text-[12px] font-bold text-gray-900 tracking-widest uppercase text-center md:text-left">THE SENSORY GASTRONOME ADMIN</span>
            </div>
            <div className="text-[11px] lg:text-[12px] text-gray-500 font-medium text-center">
              © 2024 Gastronome Global Systems. All rights reserved.
            </div>
            <div className="flex items-center gap-4 lg:gap-6 text-[11px] lg:text-[12px] text-gray-400 font-bold">
              <a href="#" className="hover:text-gray-600 transition-colors">Privacy</a>
              <a href="#" className="hover:text-gray-600 transition-colors">TOS</a>
              <a href="#" className="hover:text-gray-600 transition-colors">Contact</a>
            </div>
          </footer>

        </div>
      </main>
    </div>
  );
}
