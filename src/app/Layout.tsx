import React from 'react';
import { Outlet, useLocation } from 'react-router';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Toaster } from 'sonner';

export function Root() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login' || location.pathname === '/admin/login';
  const hideNavAndFooter = isLoginPage;

  return (
    <div className="min-h-screen bg-[#050505] selection:bg-primary/30 selection:text-white overflow-x-hidden">
      <Toaster position="top-center" richColors />
      {!hideNavAndFooter && <Navbar />}
      <main>
        <Outlet />
      </main>
      {!hideNavAndFooter && <Footer />}
    </div>
  );
}
