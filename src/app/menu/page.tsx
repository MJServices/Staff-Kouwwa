"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { 
  Search, Bell, HelpCircle, User, LayoutDashboard, 
  UtensilsCrossed, FileText, Users, Settings, Plus,
  ListFilter, ToggleRight, ToggleLeft, Pencil, ChevronLeft, ChevronRight, TrendingUp, Box, Eye, Menu, X
} from "lucide-react";

export default function MenuManagement() {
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
            <Link href="/menu" className="flex items-center gap-3 bg-[#C83431] text-white px-4 py-3 rounded-md font-medium transition-colors shadow-sm">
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
                placeholder="Search menu items..." 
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
            <a href="#" className="hidden sm:flex items-center text-sm font-bold text-[#C83431] relative">
              <div className="w-2 h-2 rounded-full bg-[#C83431] mr-2"></div>
              Live View
            </a>
            <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-full bg-blue-100 flex items-center justify-center overflow-hidden shadow-sm relative ml-0 sm:ml-2">
              <div className="w-full h-full bg-gradient-to-br from-blue-400 to-indigo-600 flex items-center justify-center">
                <User className="w-4 h-4 lg:w-5 lg:h-5 text-white" />
              </div>
            </div>
          </div>
        </header>

        {/* Menu Management Content */}
        <div className="p-4 lg:p-10 flex flex-col max-w-[1400px] w-full mx-auto">
          
          {/* Page Title & Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 lg:mb-8 gap-4">
            <div className="max-w-xl">
              <h2 className="text-[28px] lg:text-[32px] font-bold text-gray-900 tracking-tight mb-2">Menu Management</h2>
              <p className="text-gray-500 text-[14px] lg:text-[15px] leading-relaxed">
                Manage your culinary offerings, adjust pricing, and toggle item availability for the live storefront.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 w-full md:w-auto">
              <button className="flex-1 md:flex-none bg-[#EBF4FF] hover:bg-[#DCEBFF] text-[#1E3A8A] font-semibold py-2.5 px-4 lg:px-5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm text-sm lg:text-base">
                <ListFilter className="w-4 h-4" />
                Filters
              </button>
              <button className="flex-1 md:flex-none bg-[#C83431] hover:bg-[#B32B2B] text-white font-semibold py-2.5 px-4 lg:px-5 rounded-lg flex items-center justify-center gap-2 transition-colors shadow-sm text-sm lg:text-base">
                <Plus className="w-4 h-4" />
                Add New
              </button>
            </div>
          </div>

          {/* Table Container */}
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden mb-8">
            <div className="overflow-x-auto w-full">
              <div className="min-w-[800px]">
                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 px-6 lg:px-8 py-4 bg-[#F8FAFC] border-b border-gray-100">
                  <div className="col-span-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider">Item<br/>Photo</div>
                  <div className="col-span-4 text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center">Name & Description</div>
                  <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center">Category</div>
                  <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center">Price</div>
                  <div className="col-span-2 text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center">Status</div>
                  <div className="col-span-1 text-[11px] font-bold text-gray-400 uppercase tracking-wider flex items-center justify-end">Actions</div>
                </div>

                {/* Table Body */}
                <div className="flex flex-col">
                  
                  {/* Row 1 */}
                  <div className="grid grid-cols-12 gap-4 px-6 lg:px-8 py-6 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-1">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden relative shadow-sm">
                        <Image src="/aged_wagyu_ribeye.png" alt="Aged Wagyu Ribeye" fill className="object-cover" />
                      </div>
                    </div>
                    <div className="col-span-4 pr-6">
                      <h3 className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-1 truncate">Aged Wagyu Ribeye</h3>
                      <p className="text-[12px] lg:text-[13px] text-gray-400 leading-snug line-clamp-2">45-day dry aged beef with truffle butter.</p>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#E0E7FF] text-[#4338CA] text-[10px] lg:text-[11px] font-bold px-2 lg:px-3 py-1 rounded-full whitespace-nowrap">
                        Main<br/>Courses
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-base lg:text-lg font-bold text-[#C83431]">$124.00</span>
                    </div>
                    <div className="col-span-2">
                      <div className="w-10 h-5 lg:w-12 lg:h-6 bg-[#10B981] rounded-full relative flex items-center cursor-pointer transition-colors shadow-inner">
                        <div className="w-3.5 h-3.5 lg:w-4 lg:h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-[#C83431] hover:bg-red-50 p-2 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Row 2 */}
                  <div className="grid grid-cols-12 gap-4 px-6 lg:px-8 py-6 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-1">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden relative shadow-sm">
                        <Image src="/atlantic_lobster_bisque.png" alt="Atlantic Lobster Bisque" fill className="object-cover" />
                      </div>
                    </div>
                    <div className="col-span-4 pr-6">
                      <h3 className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-1 truncate">Atlantic Lobster Bisque</h3>
                      <p className="text-[12px] lg:text-[13px] text-gray-400 leading-snug line-clamp-2">Infused with cognac and fresh tarragon oil.</p>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#D1FAE5] text-[#059669] text-[10px] lg:text-[11px] font-bold px-2 lg:px-3 py-1 rounded-full">
                        Appetizers
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-base lg:text-lg font-bold text-[#C83431]">$32.00</span>
                    </div>
                    <div className="col-span-2">
                      <div className="w-10 h-5 lg:w-12 lg:h-6 bg-[#10B981] rounded-full relative flex items-center cursor-pointer transition-colors shadow-inner">
                        <div className="w-3.5 h-3.5 lg:w-4 lg:h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-[#C83431] hover:bg-red-50 p-2 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Row 3 */}
                  <div className="grid grid-cols-12 gap-4 px-6 lg:px-8 py-6 border-b border-gray-50 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-1">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden relative shadow-sm">
                        <Image src="/black_truffle_gnocchi.png" alt="Black Truffle Gnocchi" fill className="object-cover" />
                      </div>
                    </div>
                    <div className="col-span-4 pr-6">
                      <h3 className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-1 truncate">Black Truffle Gnocchi</h3>
                      <p className="text-[12px] lg:text-[13px] text-gray-300 leading-snug line-clamp-2">Hand-made potato pillows with parmigiano.</p>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#F1F5F9] text-[#64748B] text-[10px] lg:text-[11px] font-bold px-2 lg:px-3 py-1 rounded-full">
                        Pasta
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-base lg:text-lg font-bold text-[#EF4444]/60">$48.00</span>
                    </div>
                    <div className="col-span-2">
                      <div className="w-10 h-5 lg:w-12 lg:h-6 bg-[#E2E8F0] rounded-full relative flex items-center cursor-pointer transition-colors shadow-inner border border-gray-200">
                        <div className="w-3.5 h-3.5 lg:w-4 lg:h-4 bg-white rounded-full absolute left-1 shadow-sm"></div>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-[#C83431] hover:bg-red-50 p-2 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Row 4 */}
                  <div className="grid grid-cols-12 gap-4 px-6 lg:px-8 py-6 items-center hover:bg-gray-50 transition-colors">
                    <div className="col-span-1">
                      <div className="w-14 h-14 lg:w-16 lg:h-16 rounded-xl overflow-hidden relative shadow-sm">
                        <Image src="/pan_seared_king_salmon.png" alt="Pan-Seared King Salmon" fill className="object-cover" />
                      </div>
                    </div>
                    <div className="col-span-4 pr-6">
                      <h3 className="text-[14px] lg:text-[15px] font-bold text-gray-900 mb-1 truncate">Pan-Seared King Salmon</h3>
                      <p className="text-[12px] lg:text-[13px] text-gray-400 leading-snug line-clamp-2">Wild-caught, served over citrus risotto.</p>
                    </div>
                    <div className="col-span-2">
                      <span className="inline-flex items-center justify-center bg-[#E0E7FF] text-[#4338CA] text-[10px] lg:text-[11px] font-bold px-2 lg:px-3 py-1 rounded-full whitespace-nowrap">
                        Main<br/>Courses
                      </span>
                    </div>
                    <div className="col-span-2">
                      <span className="text-base lg:text-lg font-bold text-[#C83431]">$56.00</span>
                    </div>
                    <div className="col-span-2">
                      <div className="w-10 h-5 lg:w-12 lg:h-6 bg-[#10B981] rounded-full relative flex items-center cursor-pointer transition-colors shadow-inner">
                        <div className="w-3.5 h-3.5 lg:w-4 lg:h-4 bg-white rounded-full absolute right-1 shadow-sm"></div>
                      </div>
                    </div>
                    <div className="col-span-1 flex justify-end">
                      <button className="text-[#C83431] hover:bg-red-50 p-2 rounded-lg transition-colors">
                        <Pencil className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Pagination footer */}
            <div className="flex flex-col sm:flex-row items-center justify-between px-6 lg:px-8 py-5 bg-[#F8FAFC] border-t border-gray-100 gap-4">
              <span className="text-[13px] text-gray-500 font-medium text-center sm:text-left">Showing 4 of 32 items</span>
              <div className="flex items-center gap-2">
                <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:bg-gray-50 transition-colors shadow-sm bg-white">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button className="w-8 h-8 rounded-full bg-[#C83431] text-white flex items-center justify-center text-sm font-bold shadow-sm">
                  1
                </button>
                <button className="w-8 h-8 rounded-full border border-transparent flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-sm font-bold">
                  2
                </button>
                <button className="w-8 h-8 rounded-full border border-transparent flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors text-sm font-bold">
                  3
                </button>
                <button className="w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-600 hover:bg-gray-50 transition-colors shadow-sm bg-white">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            
            {/* TOP PERFORMER */}
            <div className="bg-[#FEF2F2] rounded-2xl p-6 relative overflow-hidden shadow-sm border border-red-50">
              <div className="absolute right-[-20px] bottom-[-20px] opacity-10">
                <TrendingUp className="w-40 h-40 text-red-500" />
              </div>
              <h4 className="text-[11px] font-bold text-red-500 uppercase tracking-wider mb-2 relative z-10">TOP PERFORMER</h4>
              <div className="text-[28px] font-bold text-gray-900 mb-1 relative z-10 leading-tight">Aged Wagyu</div>
              <div className="text-[13px] text-gray-500 font-medium relative z-10">Generated $12,400 this month</div>
            </div>

            {/* MENU CAPACITY */}
            <div className="bg-[#ECFDF5] rounded-2xl p-6 relative overflow-hidden shadow-sm border border-emerald-50">
              <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20">
                <Box className="w-24 h-24 text-emerald-600" />
              </div>
              <h4 className="text-[11px] font-bold text-emerald-600 uppercase tracking-wider mb-2 relative z-10">MENU CAPACITY</h4>
              <div className="text-[28px] font-bold text-gray-900 mb-1 relative z-10 leading-tight">32 Items</div>
              <div className="text-[13px] text-gray-500 font-medium relative z-10">4 categories, 2 seasonals</div>
            </div>

            {/* VISIBILITY */}
            <div className="bg-[#F0F9FF] rounded-2xl p-6 relative overflow-hidden shadow-sm border border-blue-50 md:col-span-2 lg:col-span-1">
              <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-10">
                <Eye className="w-32 h-32 text-blue-600" />
              </div>
              <h4 className="text-[11px] font-bold text-blue-600 uppercase tracking-wider mb-2 relative z-10">VISIBILITY</h4>
              <div className="text-[28px] font-bold text-gray-900 mb-1 relative z-10 leading-tight">94% Active</div>
              <div className="text-[13px] text-gray-500 font-medium relative z-10">3 items currently disabled</div>
            </div>

          </div>

        </div>
      </main>
    </div>
  );
}
