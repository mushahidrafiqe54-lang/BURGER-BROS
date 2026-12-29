import React, { useState } from 'react';
import { ArrowRight, KeyRound, Lock, Mail, Phone, User as UserIcon } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { BurgerBrosLogo, SmartImage } from '../components/BrandUI';

type Mode = 'login' | 'register' | 'forgot';

export const AuthPage: React.FC = () => {
  const { login, register, resetPassword, navigate } = useApp();
  const [mode, setMode] = useState<Mode>('login');
  const [message, setMessage] = useState<{ ok: boolean; text: string } | null>(null);

  const [loginForm, setLoginForm] = useState({ email: '', password: '' });
  const [regForm, setRegForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [forgotForm, setForgotForm] = useState({ email: '', newPassword: '' });

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    const res = login(loginForm.email, loginForm.password);
    if (!res.ok) {
      setMessage({ ok: false, text: res.message });
      return;
    }
    navigate(res.user?.role === 'admin' ? '/admin' : '/account');
  };

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    if (regForm.password.length < 6) {
      setMessage({ ok: false, text: 'Password must be at least 6 characters.' });
      return;
    }
    const res = register(regForm);
    if (!res.ok) {
      setMessage({ ok: false, text: res.message });
      return;
    }
    navigate('/account');
  };

  const handleForgot = (e: React.FormEvent) => {
    e.preventDefault();
    const res = resetPassword(forgotForm.email, forgotForm.newPassword);
    setMessage({ ok: res.ok, text: res.message });
    if (res.ok) {
      setMode('login');
      setLoginForm({ email: forgotForm.email, password: '' });
      setForgotForm({ email: '', newPassword: '' });
    }
  };

  return (
    <div className="bg-[#F8F7F4] py-14 sm:py-20">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden grid lg:grid-cols-12 items-stretch shadow-sm">
          {/* Left Visual Panel */}
          <div className="hidden lg:flex lg:col-span-5 relative bg-[#080808] p-10 flex-col justify-between overflow-hidden">
            <div className="absolute inset-0 overflow-hidden">
              <SmartImage
                src={IMAGES.heroBurger}
                alt="Burger Bros signature Double Bros Smash burger"
                eager
                className="w-full h-full object-cover brightness-105 animate-ken-burns"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/90 via-[#080808]/35 to-[#080808]/45" />
            </div>
            <div className="relative">
              <BurgerBrosLogo inverted />
            </div>
            <div className="relative space-y-3">
              <h2 className="font-display text-4xl font-bold uppercase text-white leading-tight">
                Faster Reorders. Saved Addresses. Exclusive Drops.
              </h2>
              <p className="text-sm text-white/75 leading-relaxed">
                Track every hot smash order live, save your favorite sauces and combos, and unlock members-only feast deals.
              </p>
            </div>
          </div>

          {/* Right Forms Panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12">
            {/* Switch Tabs */}
            <div className="flex items-center gap-2 p-1 bg-[#F8F7F4] rounded-xl mb-8">
              {[
                { id: 'login' as Mode, label: 'Sign In' },
                { id: 'register' as Mode, label: 'Create Account' },
                { id: 'forgot' as Mode, label: 'Reset Password' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => {
                    setMode(tab.id);
                    setMessage(null);
                  }}
                  className={`flex-1 py-2.5 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer whitespace-nowrap ${
                    mode === tab.id
                      ? 'bg-[#080808] text-[#FFBD24]'
                      : 'text-[#5C5A55] hover:text-[#080808]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {message && (
              <div
                className={`mb-5 p-3.5 rounded-lg text-xs font-semibold border ${
                  message.ok
                    ? 'bg-[#FFBD24]/20 border-[#FFBD24] text-[#080808]'
                    : 'bg-red-50 border-red-200 text-red-700'
                }`}
              >
                {message.text}
              </div>
            )}

            {mode === 'login' && (
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl font-bold uppercase text-[#080808]">
                    Welcome Back
                  </h1>
                  <p className="text-sm text-[#5C5A55] mt-1">
                    Sign in to access your orders, saved addresses, or admin panel.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Email Address
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={loginForm.email}
                      onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      value={loginForm.password}
                      onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                      placeholder="••••••••"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <div className="flex justify-end">
                  <button
                    type="button"
                    onClick={() => setMode('forgot')}
                    className="text-xs font-bold text-[#5C5A55] hover:text-[#080808] cursor-pointer"
                  >
                    Forgot password?
                  </button>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Sign In
                  <ArrowRight className="w-4 h-4" />
                </button>

                {/* Quick Local Demo Access */}
                <div className="pt-5 mt-5 border-t border-[#E7E5DF] space-y-2.5">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[#5C5A55]">
                    Quick Local Access
                  </p>
                  <div className="grid sm:grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setMessage(null);
                        const res = login('alex@burgerbros.com', 'burger123');
                        if (res.ok) navigate('/account');
                        else setMessage({ ok: false, text: res.message });
                      }}
                      className="py-2.5 px-3 rounded-lg border border-[#E7E5DF] hover:border-[#080808] text-xs font-bold text-[#080808] cursor-pointer"
                    >
                      Customer: alex@burgerbros.com
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMessage(null);
                        const res = login('admin@burgerbros.com', 'admin123');
                        if (res.ok) navigate('/admin');
                        else setMessage({ ok: false, text: res.message });
                      }}
                      className="py-2.5 px-3 rounded-lg bg-[#080808] hover:bg-[#1F1F1F] text-[#FFBD24] text-xs font-bold cursor-pointer"
                    >
                      Admin: admin@burgerbros.com
                    </button>
                  </div>
                </div>
              </form>
            )}

            {mode === 'register' && (
              <form onSubmit={handleRegister} className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl font-bold uppercase text-[#080808]">
                    Join Burger Bros
                  </h1>
                  <p className="text-sm text-[#5C5A55] mt-1">
                    Create your account in seconds for effortless ordering.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Full Name
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={regForm.name}
                      onChange={(e) => setRegForm({ ...regForm, name: e.target.value })}
                      placeholder="Your full name"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Email
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="email"
                        required
                        value={regForm.email}
                        onChange={(e) => setRegForm({ ...regForm, email: e.target.value })}
                        placeholder="you@example.com"
                        className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                      Phone
                    </label>
                    <div className="relative">
                      <Phone className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="tel"
                        required
                        value={regForm.phone}
                        onChange={(e) => setRegForm({ ...regForm, phone: e.target.value })}
                        placeholder="+1 (555) 000-0000"
                        className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Create Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={regForm.password}
                      onChange={(e) => setRegForm({ ...regForm, password: e.target.value })}
                      placeholder="Minimum 6 characters"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#FFBD24] hover:bg-[#E5A617] text-[#080808] text-xs font-extrabold uppercase tracking-wider inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  Create Account
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            )}

            {mode === 'forgot' && (
              <form onSubmit={handleForgot} className="space-y-4">
                <div>
                  <h1 className="font-display text-3xl font-bold uppercase text-[#080808]">
                    Recover Password
                  </h1>
                  <p className="text-sm text-[#5C5A55] mt-1">
                    Enter your registered email and choose a fresh password.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    Registered Email
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      value={forgotForm.email}
                      onChange={(e) => setForgotForm({ ...forgotForm, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider mb-1.5">
                    New Password
                  </label>
                  <div className="relative">
                    <KeyRound className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="password"
                      required
                      minLength={6}
                      value={forgotForm.newPassword}
                      onChange={(e) =>
                        setForgotForm({ ...forgotForm, newPassword: e.target.value })
                      }
                      placeholder="New password (min 6 chars)"
                      className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#F8F7F4] border border-[#E7E5DF] text-sm focus:outline-none focus:border-[#080808]"
                    />
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full h-12 rounded-lg bg-[#080808] hover:bg-[#FFBD24] hover:text-[#080808] text-white text-xs font-extrabold uppercase tracking-wider cursor-pointer transition-colors"
                >
                  Update Password
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
