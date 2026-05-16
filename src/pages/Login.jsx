import React, { useState } from 'react';
import { LogIn, Mail, Lock, Eye, EyeOff } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
  const navigate = useNavigate();
  const [role, setRole] = useState('admin');
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (role === 'admin') {
      if (email === 'pereira@gmail.com' && password === '1234') {
        localStorage.setItem('userRole', 'admin');
        navigate('/dashboard');
      } else {
        alert('Credenciais de Administrador inválidas!');
      }
    } else if (role === 'team') {
      if (email === 'fun@gmail.com' && password === '1234') {
        localStorage.setItem('userRole', 'employee');
        navigate('/dashboard');
      } else {
        alert('Credenciais de Equipe inválidas!');
      }
    }
  };



  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-gutter">
      <div className="w-full max-w-md space-y-stack-lg">
        {/* Logo Section */}
        <header className="text-center space-y-stack-sm">
          <h1 className="font-montserrat text-4xl sm:text-5xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent uppercase tracking-tighter">
            NIGHTFLOW
          </h1>
          <p className="font-inter text-xs text-on-surface-variant uppercase tracking-[0.2em]">
            Sistema de Gestão de Alta Performance
          </p>
        </header>

        {/* Main Login Card */}
        <main className="glass-panel rounded-xl p-container-padding shadow-2xl space-y-stack-lg">
          {/* Type Selector (Admin/Employee) */}
          <div className="flex p-1 bg-surface-container-lowest rounded-lg">
            <button 
              onClick={() => setRole('admin')}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
                role === 'admin' ? 'bg-secondary-container/20 text-secondary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              ADMINISTRADOR
            </button>
            <button 
              onClick={() => setRole('team')}
              className={`flex-1 py-2 text-xs font-semibold rounded-md transition-colors ${
                role === 'team' ? 'bg-secondary-container/20 text-secondary' : 'text-on-surface-variant hover:text-on-surface'
              }`}
            >
              EQUIPE
            </button>
          </div>

          {/* Login Form */}
          <form className="space-y-stack-md" onSubmit={handleSubmit}>
            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block ml-1" htmlFor="email">E-MAIL</label>
              <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
                <Mail className="w-5 h-5 text-outline mr-3" />
                <input 
                  className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 placeholder:text-outline-variant"
                  id="email" 
                  placeholder="seu@email.com" 
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-semibold text-on-surface-variant block ml-1" htmlFor="password">SENHA</label>
              <div className="relative flex items-center glass-panel rounded-lg px-4 py-3 neon-border-focus">
                <Lock className="w-5 h-5 text-outline mr-3" />
                <input 
                  className="bg-transparent border-none p-0 w-full text-base text-on-surface focus:ring-0 placeholder:text-outline-variant"
                  id="password" 
                  placeholder="••••••••" 
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="text-outline ml-2 hover:text-on-surface"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between pt-2">
              <label className="flex items-center space-x-2 cursor-pointer group">
                <div className="w-4 h-4 rounded border border-outline-variant group-hover:border-primary transition-colors flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-sm opacity-0 group-hover:opacity-20"></div>
                </div>
                <span className="text-xs font-semibold text-on-surface-variant">Lembrar de mim</span>
              </label>
              <a className="text-xs font-semibold text-secondary hover:underline" href="#">Esqueceu a senha?</a>
            </div>

            <button className="btn-primary w-full mt-4" type="submit">
              <span>ENTRAR</span>
              <LogIn className="w-5 h-5" />
            </button>
          </form>
        </main>

        {/* Footer Visual Decor */}
        <footer className="flex flex-col items-center space-y-stack-md pt-stack-lg">
          <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-outline-variant/30 to-transparent"></div>
          <div className="flex space-x-gutter">
            {[1, 2, 3].map((i) => (
              <div key={i} className="w-12 h-12 rounded-lg glass-panel flex items-center justify-center border border-outline-variant/20 overflow-hidden">
                <div className="w-8 h-8 rounded bg-gradient-to-br from-primary/20 to-secondary/20 animate-pulse" />
              </div>
            ))}
          </div>
          <p className="text-xs font-semibold text-outline-variant">© 2024 NightFlow Technology</p>
        </footer>
      </div>
    </div>
  );
};

export default Login;
