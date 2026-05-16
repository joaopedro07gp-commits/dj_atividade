import React from 'react';
import { LayoutDashboard, Calendar, Search, PlusCircle, LogOut } from 'lucide-react';
import { useNavigate, useLocation } from 'react-router-dom';

const Layout = ({ children }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const userRole = localStorage.getItem('userRole');

  const navItems = [
    { icon: LayoutDashboard, label: 'Início', path: '/dashboard' },
    { icon: Search, label: 'Busca', path: '/search' },
    { icon: PlusCircle, label: 'Novo', path: '/add', adminOnly: true },
    { icon: Calendar, label: 'Agenda', path: '/schedule' },
  ].filter(item => !item.adminOnly || userRole === 'admin');


  return (
    <div className="min-h-screen flex flex-col bg-background pb-20">
      {/* Top Bar */}
      <header className="glass-panel sticky top-0 z-50 px-gutter py-4 flex items-center justify-between">
        <h2 className="font-montserrat font-bold text-xl tracking-tight text-primary">NIGHTFLOW</h2>
        <button onClick={() => navigate('/login')} className="text-on-surface-variant hover:text-error transition-colors">
          <LogOut className="w-6 h-6" />
        </button>
      </header>

      {/* Main Content */}
      <main className="flex-1 p-gutter max-w-lg mx-auto w-full">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="glass-panel fixed bottom-0 left-0 right-0 z-50 flex justify-around items-center py-3 border-t border-white/5">
        {navItems.map((item) => (
          <button
            key={item.path}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center space-y-1 transition-colors ${
              location.pathname === item.path ? 'text-secondary' : 'text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <item.icon className="w-6 h-6" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
