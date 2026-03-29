import { Link } from 'react-router-dom';
import { GraduationCap, User, LogOut, LogIn, ShoppingCart } from 'lucide-react';
import { signInWithPopup, GoogleAuthProvider, signOut } from 'firebase/auth';
import { auth } from '../firebase';
import { useAuth, useCart } from '../App';
import { cn } from '../lib/utils';

export default function Navbar() {
  const { user } = useAuth();
  const { cart } = useCart();

  const handleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error('Login failed:', error);
    }
  };

  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-navy text-gold shadow-lg">
            <GraduationCap className="h-6 w-6" />
          </div>
          <span className="text-xl font-bold tracking-tight text-navy">
            GCSI <span className="text-gold font-serif italic">Institute</span>
          </span>
        </Link>

        <div className="hidden md:flex md:items-center md:gap-8">
          <Link to="/catalog" className="text-sm font-semibold text-navy/70 hover:text-gold transition-colors">
            Training Catalog
          </Link>
          <Link to="/about" className="text-sm font-semibold text-navy/70 hover:text-gold transition-colors">
            About GCSI
          </Link>
          
          <div className="flex items-center gap-4 border-l border-slate-200 pl-8">
            <Link to="/checkout" className="relative p-2 text-navy/70 hover:text-gold transition-colors">
              <ShoppingCart className="h-5 w-5" />
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-gold text-[10px] font-bold text-white shadow-sm animate-in zoom-in">
                  {cart.length}
                </span>
              )}
            </Link>

            {user ? (
              <div className="flex items-center gap-4">
                <Link 
                  to="/dashboard" 
                  className="flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2 text-sm font-bold text-navy hover:bg-slate-50 transition-all shadow-sm"
                >
                  <User className="h-4 w-4" />
                  Dashboard
                </Link>
                <button 
                  onClick={handleLogout}
                  className="text-slate-400 hover:text-red-500 transition-colors"
                  title="Logout"
                >
                  <LogOut className="h-5 w-5" />
                </button>
              </div>
            ) : (
              <button 
                onClick={handleLogin}
                className="flex items-center gap-2 rounded-xl bg-gold px-5 py-2 text-sm font-bold text-white hover:bg-gold-hover transition-all shadow-md"
              >
                <LogIn className="h-4 w-4" />
                Member Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
