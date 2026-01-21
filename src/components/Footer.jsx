import { Link } from 'react-router-dom'
import logo from '../assets/logo.png'

const Footer = () => {
    return (
        <footer className="bg-gray-50 py-16 px-6 mt-20">
            <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between">
                <div className="mb-10 md:mb-0">
                    <Link to="/" className="flex items-center gap-2 mb-4 group cursor-pointer">
                        <img src={logo} alt="TBHealth Pay" className="h-8 w-auto group-hover:scale-110 transition-transform" />
                        <h3 className="text-xl font-bold text-primary">TBHealth Pay</h3>
                    </Link>
                    <p className="text-sm text-gray-500 mt-2">Revolutionizing healthcare payments in Nigeria.</p>
                    <p className="text-sm text-gray-400 mt-6">© 2026 TBHealth Pay. All rights reserved.</p>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-12">
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-gray-900 uppercase text-xs tracking-widest">Product</h4>
                        <Link to="/features" className="text-sm text-gray-600 hover:text-primary transition-colors">Features</Link>
                        <Link to="/pricing" className="text-sm text-gray-600 hover:text-primary transition-colors">Pricing</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-gray-900 uppercase text-xs tracking-widest">Company</h4>
                        <Link to="/about" className="text-sm text-gray-600 hover:text-primary transition-colors">About</Link>
                        <Link to="/contact" className="text-sm text-gray-600 hover:text-primary transition-colors">Contact</Link>
                    </div>
                    <div className="flex flex-col gap-3">
                        <h4 className="font-bold text-gray-900 uppercase text-xs tracking-widest">Legal</h4>
                        <Link to="/privacy" className="text-sm text-gray-600 hover:text-primary transition-colors">Privacy</Link>
                        <Link to="/terms" className="text-sm text-gray-600 hover:text-primary transition-colors">Terms</Link>
                    </div>
                </div>
            </div>
        </footer>
    )
}

export default Footer
