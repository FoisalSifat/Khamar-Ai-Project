
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './components/Dashboard';
import AISolver from './components/AISolver';
import RecordSystem from './components/RecordSystem';
import VetFinder from './components/VetFinder';
import EmergencyMode from './components/EmergencyMode';
import FoodGuide from './components/FoodGuide';
import { StorageService } from './services/storageService';
import { User } from './types';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState('home');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [userName, setUserName] = useState('');

  useEffect(() => {
    const user = StorageService.getUser();
    if (user) {
      setIsLoggedIn(true);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim()) return;
    const user: User = {
      id: Date.now().toString(),
      name: userName,
      phone: '01XXXXXXXXX',
      role: 'farmer',
      district: 'ব্রাহ্মণবাড়িয়া'
    };
    StorageService.setUser(user);
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-grameen-green flex items-center justify-center p-6">
        <div className="bg-white p-8 rounded-3xl shadow-2xl w-full max-w-md text-center space-y-6">
          <div className="space-y-2">
            <h1 className="text-4xl font-bold text-grameen-green">খামার</h1>
            <p className="text-gray-500">আপনার ডিজিটাল গরু পালন সহকারী</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="text"
              placeholder="আপনার নাম লিখুন"
              className="w-full border-2 border-green-100 p-4 rounded-xl outline-none focus:border-grameen-green text-center text-lg"
              value={userName}
              onChange={(e) => setUserName(e.target.value)}
              required
            />
            <button
              type="submit"
              className="w-full bg-grameen-green text-white py-4 rounded-xl font-bold text-xl shadow-lg hover:bg-green-700 transition-all"
            >
              প্রবেশ করুন
            </button>
          </form>
          <div className="pt-4 border-t text-xs text-gray-400">
            গ্রামীণ অর্থনীতি শক্তিশালী করতে আমরা প্রতিশ্রুতিবদ্ধ
          </div>
        </div>
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'home': return <Dashboard />;
      case 'ai': return <AISolver />;
      case 'records': return <RecordSystem />;
      case 'vets': return <VetFinder />;
      case 'emergency': return <EmergencyMode />;
      case 'food': return <FoodGuide />;
      default: return <Dashboard />;
    }
  };

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab}>
      {renderContent()}
    </Layout>
  );
};

export default App;
