"use client"
import { CartContext } from '@/context/CartContext'
import { signOut, useSession } from 'next-auth/react'
import Link from 'next/link'
import React, { useContext, useState } from 'react'

export default function Navbar() {
   const { data: session} = useSession()
   const{NumperOfItems} = useContext(CartContext)!
   const [isMenuOpen, setIsMenuOpen] = useState(false)

   function logOut(){
    signOut({
      callbackUrl:"/login"
    })
   }

   function toggleMenu() {
    setIsMenuOpen(!isMenuOpen)
   }

  return (
    <>
      <nav className="bg-linear-to-r from-emerald-700 to-emerald-600 text-white fixed start-0 end-0 top-0 z-50 shadow-lg">
        <div className="container w-full lg:w-[90%] xl:w-[80%] mx-auto px-4 py-3">
          <div className="flex justify-between items-center">
            
            {/* Logo - Left on desktop */}
            <Link href="/" className="flex items-center gap-2 text-xl lg:text-2xl font-bold hover:text-emerald-200 transition-colors">
              <i className="fa-solid fa-cart-arrow-down"></i>
              <span>Fresh Cart</span>
            </Link>

            {/* Desktop Navigation - Left side next to logo */}
            <div className="hidden lg:flex items-center gap-6 flex-1 ml-8">
              <DesktopNav session={session} NumperOfItems={NumperOfItems} />
            </div>

            {/* Desktop Auth - Right side */}
            <div className="hidden lg:block">
              <DesktopAuth session={session} logOut={logOut} />
            </div>

            {/* Mobile Menu Button */}
            <button 
              onClick={toggleMenu}
              className="lg:hidden text-2xl p-2 hover:bg-emerald-600 rounded-lg transition-colors"
            >
              <i className={`fa-solid ${isMenuOpen ? 'fa-times' : 'fa-bars'}`}></i>
            </button>
          </div>

          {/* Mobile Menu Dropdown */}
          {isMenuOpen && (
            <div className="lg:hidden mt-4 pt-4 border-t border-emerald-500 animate-slideDown">
              <MobileMenu 
                session={session} 
                NumperOfItems={NumperOfItems} 
                logOut={logOut}
                onLinkClick={() => setIsMenuOpen(false)}
              />
            </div>
          )}
        </div>
      </nav>

      {/* Add animation styles */}
      <style jsx>{`
        @keyframes slideDown {
          from {
            opacity: 0;
            transform: translateY(-10px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        .animate-slideDown {
          animation: slideDown 0.3s ease-out;
        }
      `}</style>
    </>
  )
}

// Desktop Navigation Component - Updated for left alignment
function DesktopNav({ session, NumperOfItems }: { session: any, NumperOfItems: number }) {
  return (
    <ul className="flex items-center gap-5 text-sm lg:text-base">
      <li>
        <Link href="/" className="hover:text-emerald-200 transition-colors px-2 py-1">
          Home
        </Link>
      </li>
      
      {session && (
        <li className='relative'>
          <Link href="/cart" className="hover:text-emerald-200 transition-colors px-2 py-1 flex items-center gap-1">
            Cart
            <i className="fa-solid fa-cart-shopping text-lg"></i>
            {NumperOfItems > 0 && (
              <span className='absolute -top-2 -right-2 bg-emerald-950 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse'>
                {NumperOfItems}
              </span>
            )}
          </Link>
        </li>
      )}
      
      <li>
        <Link href="/products" className="hover:text-emerald-200 transition-colors px-2 py-1">
          Products
        </Link>
      </li>
      
      <li>
        <Link href="/categories" className="hover:text-emerald-200 transition-colors px-2 py-1">
          Categories
        </Link>
      </li>
      
      <li>
        <Link href="/brands" className="hover:text-emerald-200 transition-colors px-2 py-1">
          Brands
        </Link>
      </li>
      
      {session && (
        <>
          <li>
            <Link href="/wishList" className="hover:text-emerald-200 transition-colors px-2 py-1 flex items-center gap-1">
              Wish List
              <i className="fa-regular fa-heart"></i>
            </Link>
          </li>
          
          <li>
            <Link href="/allorders" className="hover:text-emerald-200 transition-colors px-2 py-1">
              All Orders
            </Link>
          </li>
        </>
      )}
    </ul>
  )
}

// Desktop Auth Component - Updated for right alignment
function DesktopAuth({ session, logOut }: { session: any, logOut: () => void }) {
  return (
    <div className="flex items-center justify-end gap-4">
      {!session ? (
        <>
          {/* Social Icons */}
          <div className="flex items-center gap-3 text-lg">
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>

          {/* Auth Buttons */}
          <div className="flex items-center gap-3">
            <Link 
              href="/login" 
              className="bg-white text-emerald-700 px-4 py-2 rounded-lg hover:bg-emerald-50 transition-colors font-medium text-sm shadow-md"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              className="border border-white text-white px-4 py-2 rounded-lg hover:bg-emerald-500 transition-colors font-medium text-sm"
            >
              Register
            </Link>
          </div>
        </>
      ) : (
        <div className="flex items-center gap-4">
          {/* User Info */}
          <div className="flex items-center gap-3 bg-emerald-800 px-4 py-2 rounded-lg">
            <div className="w-8 h-8 bg-emerald-500 rounded-full flex items-center justify-center">
              <i className="fa-regular fa-user text-white"></i>
            </div>
            <div className="hidden md:block">
              <p className="text-xs text-emerald-200">Welcome back</p>
              <p className="text-sm font-semibold">{session?.user.name}</p>
            </div>
          </div>
          
          {/* Sign Out Button */}
          <button 
            onClick={logOut} 
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg transition-colors text-sm font-medium"
          >
            <i className="fa-solid fa-sign-out-alt"></i>
            <span className="hidden md:inline">Sign Out</span>
          </button>
        </div>
      )}
    </div>
  )
}

// Mobile Menu Component (no changes needed here)
function MobileMenu({ session, NumperOfItems, logOut, onLinkClick }: { 
  session: any, 
  NumperOfItems: number, 
  logOut: () => void,
  onLinkClick: () => void 
}) {
  return (
    <div className="flex flex-col gap-4">
      {/* Navigation Links */}
      <ul className="flex flex-col gap-3">
        <li>
          <Link 
            href="/" 
            onClick={onLinkClick}
            className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-home w-6"></i> Home
          </Link>
        </li>
        
        <li>
          <Link 
            href="/products" 
            onClick={onLinkClick}
            className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-box w-6"></i> Products
          </Link>
        </li>
        
        <li>
          <Link 
            href="/categories" 
            onClick={onLinkClick}
            className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-tags w-6"></i> Categories
          </Link>
        </li>
        
        <li>
          <Link 
            href="/brands" 
            onClick={onLinkClick}
            className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors"
          >
            <i className="fa-solid fa-copyright w-6"></i> Brands
          </Link>
        </li>
        
        {session && (
          <>
            <li className='relative'>
              <Link 
                href="/cart" 
                onClick={onLinkClick}
                className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors flex items-center justify-between"
              >
                <span><i className="fa-solid fa-cart-shopping w-6"></i> Cart</span>
                {NumperOfItems > 0 && (
                  <span className='bg-emerald-950 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center'>
                    {NumperOfItems}
                  </span>
                )}
              </Link>
            </li>
            
            <li>
              <Link 
                href="/wishList" 
                onClick={onLinkClick}
                className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors"
              >
                <i className="fa-regular fa-heart w-6"></i> Wish List
              </Link>
            </li>
            
            <li>
              <Link 
                href="/allorders" 
                onClick={onLinkClick}
                className="block py-2 px-4 hover:bg-emerald-600 rounded-lg transition-colors"
              >
                <i className="fa-solid fa-truck w-6"></i> All Orders
              </Link>
            </li>
          </>
        )}
      </ul>

      {/* Divider */}
      <div className="border-t border-emerald-500 my-2"></div>

      {/* Auth Section for Mobile */}
      {!session ? (
        <>
          {/* Auth Buttons */}
          <div className="flex flex-col gap-2">
            <Link 
              href="/login" 
              onClick={onLinkClick}
              className="bg-white text-emerald-700 px-4 py-3 rounded-lg hover:bg-emerald-50 transition-colors font-medium text-center"
            >
              Login
            </Link>
            <Link 
              href="/register" 
              onClick={onLinkClick}
              className="border border-white text-white px-4 py-3 rounded-lg hover:bg-emerald-500 transition-colors font-medium text-center"
            >
              Register
            </Link>
          </div>

          {/* Social Icons */}
          <div className="flex justify-center gap-4 text-xl py-2">
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-facebook-f"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-twitter"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-youtube"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-instagram"></i>
            </a>
            <a href="#" className="hover:text-emerald-200 transition-colors">
              <i className="fa-brands fa-linkedin-in"></i>
            </a>
          </div>
        </>
      ) : (
        <div className="flex flex-col gap-3">
          {/* User Info */}
          <div className="flex items-center gap-3 bg-emerald-800 p-3 rounded-lg">
            <div className="w-10 h-10 bg-emerald-500 rounded-full flex items-center justify-center">
              <i className="fa-regular fa-user text-white"></i>
            </div>
            <div>
              <p className="text-xs text-emerald-200">Welcome back</p>
              <p className="text-sm font-semibold">{session?.user.name}</p>
              <p className="text-xs text-emerald-300">{session?.user.email}</p>
            </div>
          </div>
          
          {/* Sign Out Button */}
          <button 
            onClick={() => {
              logOut()
              onLinkClick()
            }} 
            className="flex items-center justify-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-3 rounded-lg transition-colors text-sm font-medium w-full"
          >
            <i className="fa-solid fa-sign-out-alt"></i>
            Sign Out
          </button>
        </div>
      )}
    </div>
  )
}