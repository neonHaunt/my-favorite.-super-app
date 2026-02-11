
import React, { useState, useEffect } from 'react';
import { AppState, User } from './types';
import SplashScreen from './components/SplashScreen';
import AuthScreen from './components/AuthScreen';
import ChatInterface from './components/ChatInterface';
import { LogOut, LayoutGrid, Heart, History, Settings } from 'lucide-react';

const App: React.FC = () => {
  const [currentState, setCurrentState] = useState<AppState>(AppState.SPLASH);
  const [user, setUser] = useState<User | null>(null);

  const handleLogin = (loggedUser: User) => {
    setUser(loggedUser);
    setCurrentState(AppState.MAIN);
  };

  const handleLogout = () => {
    setUser(null);
    setCurrentState(AppState.AUTH);
  };

  return (
    <div className="min-h-screen font-sans selection:bg-deepOrange selection:text-royalBlue">
      {currentState === AppState.SPLASH && (
        <SplashScreen onFinish={() => setCurrentState(AppState.AUTH)} />
      )}

      {currentState === AppState.AUTH && (
        <AuthScreen onLogin={handleLogin} />
      )}

      {currentState === AppState.MAIN && user && (
        <div className="flex h-screen p-4 gap-4 bg-royal-gradient">
          {/* Sidebar - Desktop Only */}
          <aside className="hidden lg:flex flex-col w-64 bg-royalBlue/40 backdrop-blur-md rounded-3xl border border-white/10 p-6 shadow-xl">
             <h1 className="text-deepOrange text-2xl font-black italic mb-10 transform -skew-x-12">
               MY FAVORITE
             </h1>
             
             <nav className="flex-1 space-y-2">
                <SidebarItem icon={<LayoutGrid size={20}/>} label="Dashboard" active />
                <SidebarItem icon={<History size={20}/>} label="Memory" />
                <SidebarItem icon={<Heart size={20}/>} label="Favorites" />
                <SidebarItem icon={<Settings size={20}/>} label="Preferences" />
             </nav>

             <div className="pt-6 border-t border-white/10">
                <div className="flex items-center gap-3 mb-6">
                   <img src={user.avatar} className="w-10 h-10 rounded-full border border-deepOrange" alt="Profile" />
                   <div className="overflow-hidden">
                      <p className="text-sm font-bold text-white truncate">{user.name}</p>
                      <p className="text-[10px] text-white/40 truncate">Royal Member</p>
                   </div>
                </div>
                <button 
                  onClick={handleLogout}
                  className="flex items-center gap-3 text-white/60 hover:text-deepOrange transition-colors w-full font-bold text-sm uppercase tracking-widest"
                >
                  <LogOut size={18}/> Sign Out
                </button>
             </div>
          </aside>

          {/* Main Content Area */}
          <main className="flex-1 flex flex-col min-w-0">
             <ChatInterface user={user} />
          </main>
        </div>
      )}
    </div>
  );
};

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const SidebarItem: React.FC<SidebarItemProps> = ({ icon, label, active }) => (
  <button className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all font-bold uppercase tracking-widest text-xs ${active ? 'bg-deepOrange text-royalBlue shadow-lg' : 'text-white/60 hover:bg-white/5 hover:text-white'}`}>
    {icon}
    {label}
  </button>
);

export default App;
