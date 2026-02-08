
import React, { useState } from 'react';
import { Coffee, Lock, Mail, Loader2, ArrowLeft } from 'lucide-react';
import { Button, Card } from '../components/UI';
import { auth } from '../lib/auth';
import { User } from '../types';

interface LoginProps {
  onLoginSuccess: (user: User) => void;
  onBack: () => void;
}

export const Login: React.FC<LoginProps> = ({ onLoginSuccess, onBack }) => {
  const [email, setEmail] = useState('admin@techlatte.com');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const user = await auth.login(email, 'password123');
      onLoginSuccess(user);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-stone-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-brand-100 rounded-full blur-3xl -mr-20 -mt-20 opacity-50"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-brand-200 rounded-full blur-3xl -ml-20 -mb-20 opacity-30"></div>

      <div className="max-w-md w-full relative z-10">
        <button onClick={onBack} className="flex items-center gap-2 text-stone-400 hover:text-brand-600 mb-8 transition-colors font-bold text-sm">
          <ArrowLeft className="w-4 h-4" /> 返回首頁
        </button>

        <Card className="p-8 shadow-gold border-none">
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-brand-600 rounded-2xl flex items-center justify-center text-white shadow-lg mb-4">
              <Coffee className="w-8 h-8" />
            </div>
            <h1 className="text-2xl font-bold font-serif text-stone-900 tracking-tight">後台管理系統</h1>
            <p className="text-sm text-stone-500 mt-2">請使用管理員帳號登入</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-500">電子郵件</label>
              <div className="relative">
                <Mail className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-sm"
                  placeholder="name@company.com"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-stone-500">密碼</label>
              <div className="relative">
                <Lock className="absolute left-3 top-3 w-4 h-4 text-stone-400" />
                <input 
                  type="password" 
                  defaultValue="password"
                  className="w-full bg-stone-50 border border-stone-200 rounded-xl py-2.5 pl-10 pr-4 outline-none focus:ring-2 focus:ring-brand-500/20 focus:border-brand-500 transition-all text-sm"
                  placeholder="••••••••"
                  required
                />
              </div>
            </div>

            {error && <p className="text-xs text-red-500 font-bold bg-red-50 p-3 rounded-lg border border-red-100">{error}</p>}

            <Button 
              type="submit" 
              className="w-full py-6 bg-brand-600 hover:bg-brand-700 text-white font-bold text-base shadow-gold disabled:bg-stone-300"
              disabled={loading}
            >
              {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : '登入系統'}
            </Button>
          </form>

          <div className="mt-8 pt-8 border-t border-stone-100 text-center">
            <p className="text-[10px] text-stone-400 font-bold uppercase tracking-widest mb-3">測試帳號提示</p>
            <div className="flex flex-col gap-2">
              <span className="text-xs text-stone-500">Admin: admin@techlatte.com</span>
              <span className="text-xs text-stone-500">Editor: editor@techlatte.com</span>
              <span className="text-xs text-stone-500">Viewer: demo@techlatte.com</span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};
