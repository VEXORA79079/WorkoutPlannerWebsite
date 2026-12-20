import React from 'react';
import { Menu, X, Dumbbell, LogOut, LayoutDashboard, Film, User } from 'lucide-react';
import { Link, useNavigate } from 'react-router';
import { supabase } from '../../utils/supabase/client';
import { motion, AnimatePresence } from 'motion/react';
import { toast } from 'sonner';

export function Navbar() {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = React.useState(false);
  const [user, setUser] = React.useState<any>(null);
  const [isLoading, setIsLoading] = React.useState(true);

  React.useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
      setIsLoading(false);
    });

    return () => subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    toast.success('Logged out successfully');
    navigate('/');
  };

  const navLinks = user 
    ? [
        { name: 'DASHBOARD', href: '/dashboard', icon: <LayoutDashboard className="w-4 h-4" />, isLink: true },
        { name: 'USER PAGE', href: '/user', icon: <User className="w-4 h-4" />, isLink: true },
        { name: 'ROUTINES', href: '/dashboard#workouts', icon: <Dumbbell className="w-4 h-4" />, isLink: true },
        { name: 'VIDEOS', href: '/dashboard#video-library', icon: <Film className="w-4 h-4" />, isLink: true },
      ]
    : [
        { name: 'FEATURES', href: '/#features', isLink: false },
        { name: 'WORKOUTS', href: '/#workouts', isLink: false },
      ];

  const NavItem = ({ link }: { link: any }) => {
    const baseClass = "flex items-center gap-2 text-[10px] font-black tracking-[0.2em] text-gray-400 hover:text-primary transition-colors";
    if (link.isLink) {
      return (
        <Link to={link.href} className={baseClass}>
          {link.icon}
          {link.name}
        </Link>
      );
    }
    return (
      <a href={link.href} className={baseClass}>
        {link.icon}
        {link.name}
      </a>
    );
  };

  return (
    <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-xl border-b border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="p-2 bg-primary rounded-lg group-hover:rotate-12 transition-transform duration-300 shadow-[0_0_20px_rgba(175,255,0,0.3)]">
              <Dumbbell className="w-6 h-6 text-black" />
            </div>
            <span className="text-2xl font-black tracking-tighter text-white">FITPATH<span className="text-primary">.</span></span>
          </Link>
          
          <div className="hidden md:flex items-center gap-10">
            {navLinks.map((link) => (
              <NavItem key={link.name} link={link} />
            ))}
            
            <div className="flex items-center gap-6 pl-10 border-l border-white/10">
              {isLoading ? (
                <div className="h-10 w-24 bg-white/5 animate-pulse rounded-full" />
              ) : user ? (
                <div style={{ display: 'contents' }}>
                  <Link to="/user" className="flex flex-col items-end group">
                    <span className="text-[10px] font-black text-primary uppercase tracking-widest group-hover:text-white transition-colors">ATHLETE</span>
                    <span className="text-sm font-black text-white leading-tight">
                      {user.user_metadata?.name || user.email?.split('@')[0]}
                    </span>
                  </Link>
                  <button 
                    onClick={handleLogout}
                    className="p-3 bg-white/5 text-gray-400 hover:text-red-500 hover:bg-red-500/10 rounded-full transition-all border border-white/5"
                    title="Log out"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <Link to="/login" className="bg-primary text-black px-8 py-3 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white transition-all shadow-[0_0_30px_rgba(175,255,0,0.2)] hover:shadow-[0_0_40px_rgba(175,255,0,0.3)] active:scale-95">
                  Access Portal
                </Link>
              )}
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
            <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-white">
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="md:hidden bg-background border-b border-white/5 px-4 py-8 space-y-4 overflow-hidden"
          >
            {navLinks.map((link) => (
              link.isLink ? (
                <Link 
                  key={link.name}
                  to={link.href}
                  className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 text-sm font-black text-white uppercase tracking-widest border border-white/5"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">{link.icon}</div>
                  {link.name}
                </Link>
              ) : (
                <a 
                  key={link.name}
                  href={link.href} 
                  className="flex items-center gap-4 px-6 py-4 rounded-2xl bg-white/5 text-sm font-black text-white uppercase tracking-widest border border-white/5"
                  onClick={() => setIsOpen(false)}
                >
                  <div className="p-2 bg-primary/10 rounded-lg text-primary">{link.icon}</div>
                  {link.name}
                </a>
              )
            ))}
            
            {user ? (
              <div className="space-y-4 pt-6 border-t border-white/10">
                <div className="px-6">
                  <div className="text-[10px] font-black text-primary uppercase tracking-widest mb-1">SIGNED IN AS</div>
                  <div className="text-lg font-black text-white">{user.email}</div>
                </div>
                <button 
                  onClick={() => { handleLogout(); setIsOpen(false); }}
                  className="w-full bg-red-500/10 text-red-500 border border-red-500/20 px-6 py-4 rounded-2xl text-center text-sm font-black uppercase tracking-widest"
                >
                  TERMINATE SESSION
                </button>
              </div>
            ) : (
              <Link to="/login" className="block w-full bg-primary text-black px-6 py-4 rounded-2xl text-center text-sm font-black uppercase tracking-widest shadow-xl shadow-primary/10" onClick={() => setIsOpen(false)}>
                ACCESS PORTAL
              </Link>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
