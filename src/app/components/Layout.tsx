import { Outlet, Link, useLocation } from "react-router";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Dumbbell, Calendar, Heart, Share2 } from "lucide-react";
import { useState, useEffect } from "react";
import { Toaster } from "sonner";

export function Layout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans">
      <Toaster position="top-center" />
      <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <div className="bg-orange-500 p-2 rounded-lg text-white">
                <Dumbbell size={24} />
              </div>
              <span className="font-bold text-xl tracking-tight uppercase">PlanPulse</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-sm font-medium hover:text-orange-500 transition-colors">Home</Link>
              <Link to="/about" className="text-sm font-medium hover:text-orange-500 transition-colors">About Planning</Link>
              <a href="#features" className="text-sm font-medium hover:text-orange-500 transition-colors">Features</a>
              <a href="#demo" className="text-sm font-medium hover:text-orange-500 transition-colors">Demo</a>
              <button className="bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-orange-500 transition-colors">
                Get Started
              </button>
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden flex items-center">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2">
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-white border-b border-slate-100"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                <Link to="/" className="block px-3 py-4 text-base font-medium border-b border-slate-50">Home</Link>
                <Link to="/about" className="block px-3 py-4 text-base font-medium border-b border-slate-50">About Planning</Link>
                <a href="#features" className="block px-3 py-4 text-base font-medium border-b border-slate-50">Features</a>
                <a href="#demo" className="block px-3 py-4 text-base font-medium border-b border-slate-50">Demo</a>
                <div className="pt-4 px-3">
                  <button className="w-full bg-slate-900 text-white px-5 py-3 rounded-xl font-semibold">
                    Get Started
                  </button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="flex-grow">
        <Outlet />
      </main>

      <footer className="bg-slate-900 text-slate-400 py-16 px-4">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-1">
             <div className="flex items-center space-x-2 text-white mb-6">
              <div className="bg-orange-500 p-2 rounded-lg">
                <Dumbbell size={20} />
              </div>
              <span className="font-bold text-xl tracking-tight uppercase">PlanPulse</span>
            </div>
            <p className="text-sm leading-relaxed max-w-xs">
              Empowering athletes and fitness enthusiasts to achieve their goals through scientifically backed planning techniques.
            </p>
          </div>
          
          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Navigation</h4>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="hover:text-orange-500 transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 transition-colors">The Science</Link></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Planner Templates</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Community</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Resources</h4>
            <ul className="space-y-4 text-sm">
              <li><a href="#" className="hover:text-orange-500 transition-colors">Blog</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Success Stories</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Training Guides</a></li>
              <li><a href="#" className="hover:text-orange-500 transition-colors">Newsletter</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-6 uppercase tracking-wider text-xs">Contact</h4>
             <ul className="space-y-4 text-sm">
              <li>hello@planpulse.io</li>
              <li>(555) 123-4567</li>
              <li className="flex space-x-4 pt-2">
                <Share2 size={18} className="cursor-pointer hover:text-white" />
                <Heart size={18} className="cursor-pointer hover:text-white" />
                <Calendar size={18} className="cursor-pointer hover:text-white" />
              </li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto pt-16 mt-16 border-t border-slate-800 text-xs text-center flex flex-col md:flex-row justify-between items-center">
          <p>© 2026 PlanPulse. All rights reserved.</p>
          <div className="flex space-x-8 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
