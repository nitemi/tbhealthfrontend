import React from 'react'
import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const Navbar = () => {
    return (
        <nav className="flex justify-between items-center px-8 py-4 bg-white shadow-sm fixed w-full top-0 z-50">
            <Link to="/" className="flex items-center gap-2">
                <img src={logo} alt="TBHealth Pay Logo" className="h-10 w-auto" />
                <span className="text-2xl font-bold text-primary">TBHealth Pay</span>
            </Link>
            <div className="hidden md:flex gap-6">
                <Link to="/" className="text-gray-600 hover:text-primary">Home</Link>
                <Link to="/features" className="text-gray-600 hover:text-primary">Features</Link>
                <Link to="/pricing" className="text-gray-600 hover:text-primary">Pricing</Link>
                <Link to="/about" className="text-gray-600 hover:text-primary">About Us</Link>
                <Link to="/contact" className="text-gray-600 hover:text-primary">Contact</Link>
            </div>
            <div>
                <Link to="/login" className="px-4 py-2 text-primary font-medium">Login</Link>
                <Link to="/register" className="px-4 py-2 bg-primary text-white rounded-md ml-2">Get Started</Link>
            </div>
        </nav>
    )
}

export default Navbar
