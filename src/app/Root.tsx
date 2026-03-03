import { Outlet, Link, useLocation } from "react-router";
import { Dumbbell, Menu, X, ChevronRight, Github, Twitter, Instagram } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Root() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setIsMenuOpen(false);
  }, [location]);

  return (
    <div className="min-h-screen bg-neutral-950 text-neutral-50 flex flex-col font-sans">
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-neutral-950/80 backdrop-blur-lg border-b border-neutral-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Link to="/" className="flex items-center space-x-2">
              <Dumbbell className="w-8 h-8 text-lime-400" />
              <span className="text-xl font-bold tracking-tighter italic">FLEXPLAN</span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="hover:text-lime-400 transition-colors">Home</Link>
              <Link to="/why-planners" className="hover:text-lime-400 transition-colors">Why Plan?</Link>
              <Link to="/features" className="hover:text-lime-400 transition-colors">Features</Link>
              <button className="bg-lime-400 text-neutral-950 px-5 py-2 rounded-full font-bold hover:bg-lime-300 transition-colors cursor-pointer">
                Get Started
              </button>
            </div>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button onClick={() => setIsMenuOpen(!isMenuOpen)} className="p-2 text-neutral-400">
                {isMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu Overlay */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-16 left-0 w-full bg-neutral-900 border-b border-neutral-800 p-4"
            >
              <div className="flex flex-col space-y-4">
                <Link to="/" className="text-lg py-2">Home</Link>
                <Link to="/why-planners" className="text-lg py-2">Why Plan?</Link>
                <Link to="/features" className="text-lg py-2">Features</Link>
                <button className="bg-lime-400 text-neutral-950 px-5 py-3 rounded-xl font-bold">
                  Get Started
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Main Content */}
      <main className="flex-grow pt-16">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 border-t border-neutral-800 pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <div className="col-span-1 md:col-span-2">
              <Link to="/" className="flex items-center space-x-2 mb-6">
                <Dumbbell className="w-8 h-8 text-lime-400" />
                <span className="text-2xl font-bold tracking-tighter italic">FLEXPLAN</span>
              </Link>
              <p className="text-neutral-400 mb-6 max-w-md">
                Revolutionizing the way you track, plan, and execute your fitness goals. 
                Whether you're a pro athlete or just starting out, we have the tools you need to succeed.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-lime-400 hover:text-neutral-950 transition-all">
                  <Twitter className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-lime-400 hover:text-neutral-950 transition-all">
                  <Instagram className="w-5 h-5" />
                </a>
                <a href="#" className="p-2 bg-neutral-800 rounded-full hover:bg-lime-400 hover:text-neutral-950 transition-all">
                  <Github className="w-5 h-5" />
                </a>
              </div>
            </div>
            
            <div>
              <h3 className="text-lg font-bold mb-6">Quick Links</h3>
              <ul className="space-y-4 text-neutral-400">
                <li><Link to="/" className="hover:text-lime-400 transition-colors">Home</Link></li>
                <li><Link to="/why-planners" className="hover:text-lime-400 transition-colors">Why Plan?</Link></li>
                <li><Link to="/features" className="hover:text-lime-400 transition-colors">Features</Link></li>
                <li><a href="#" className="hover:text-lime-400 transition-colors">Pricing</a></li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-bold mb-6">Support</h3>
              <ul className="space-y-4 text-neutral-400">
                <li><a href="#" className="hover:text-lime-400 transition-colors">Help Center</a></li>
                <li><a href="#" className="hover:text-lime-400 transition-colors">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-lime-400 transition-colors">Terms of Service</a></li>
                <li><a href="#" className="hover:text-lime-400 transition-colors">Contact Us</a></li>
              </ul>
            </div>
          </div>
          <div className="border-t border-neutral-800 pt-8 text-center text-neutral-500 text-sm">
            &copy; {new Date().getFullYear()} FlexPlan Workout Planners. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
