
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'home', label: 'হোম', icon: '🏠' },
    { id: 'ai', label: 'পরামর্শ', icon: '🐄' },
    { id: 'records', label: 'রেকর্ড', icon: '📒' },
    { id: 'vets', label: 'ডাক্তার', icon: '🧑‍⚕️' },
    { id: 'food', label: 'খাদ্য', icon: '🥬' }
  ];

  return (
    <div className="min-h-screen flex flex-col pb-20">
      <header className="bg-grameen-green text-white p-4 sticky top-0 z-50 shadow-md flex justify-between items-center">
        <h1 className="text-2xl font-bold">খামার (Khamar)</h1>
        <button onClick={() => setActiveTab('emergency')} className="bg-red-600 px-3 py-1 rounded-full text-sm animate-pulse font-bold">জরুরী</button>
      </header>
      
      <main className="flex-1 p-4 max-w-2xl mx-auto w-full">
        {children}
      </main>

      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around p-2 shadow-lg z-50">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center p-2 rounded-lg transition-colors ${
              activeTab === item.id ? 'text-grameen-green font-bold' : 'text-gray-500'
            }`}
          >
            <span className="text-2xl">{item.icon}</span>
            <span className="text-xs">{item.label}</span>
          </button>
        ))}
      </nav>
    </div>
  );
};

export default Layout;
