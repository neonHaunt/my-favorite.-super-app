
import React from 'react';
import { User } from '../types';

interface AuthScreenProps {
  onLogin: (user: User) => void;
}

const AuthScreen: React.FC<AuthScreenProps> = ({ onLogin }) => {
  const handleSocialLogin = (provider: 'Google' | 'Apple') => {
    // Mock successful login
    const mockUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      name: `Royal User`,
      email: `user@example.com`,
      avatar: `https://picsum.photos/seed/${provider}/200`
    };
    onLogin(mockUser);
  };

  return (
    <div className="fixed inset-0 bg-royal-gradient flex flex-col items-center justify-center p-6">
      <div className="bg-deepPurple/80 p-10 rounded-3xl border border-deepOrange/30 backdrop-blur-md shadow-2xl max-w-md w-full text-center">
        <h2 className="text-3xl font-bold text-white mb-2 italic">Welcome to the Club</h2>
        <p className="text-deepOrange/80 mb-8 font-medium">Please sign in to access your personalized concierge.</p>
        
        <div className="space-y-4">
          <button 
            onClick={() => handleSocialLogin('Google')}
            className="w-full flex items-center justify-center gap-3 bg-white text-gray-900 py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform active:scale-95"
          >
            <img src="https://www.google.com/favicon.ico" className="w-5 h-5" alt="Google" />
            Sign in with Google
          </button>
          
          <button 
            onClick={() => handleSocialLogin('Apple')}
            className="w-full flex items-center justify-center gap-3 bg-black text-white py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform active:scale-95 border border-white/20"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 384 512"><path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z"/></svg>
            Sign in with Apple
          </button>
        </div>
        
        <p className="mt-8 text-white/40 text-xs">
          By signing in, you agree to our Royal Terms of Service.
        </p>
      </div>
    </div>
  );
};

export default AuthScreen;
