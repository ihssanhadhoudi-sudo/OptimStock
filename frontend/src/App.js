import React, { useState } from 'react';
import Login from './components/auth/Login';
import Register from './components/auth/Register';
import Dashboard from './components/dashboard/Dashboard';
import Stock from './components/stock/Stock';
import Caisse from './components/caisse/Caisse';
import CreditList from './components/credit/CreditList';
import DamanForm from './components/daman/DamanForm';
import ChatWindow from './components/omar/ChatWindow';
import Prediction from './components/prediction/Prediction';
import Subscription from './components/subscription/Subscription';
import SuperAdmin from './components/admin/SuperAdmin';
import MenuPlus from './components/menu/MenuPlus';
import BottomNav from './components/common/BottomNav';

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authView, setAuthView] = useState('login');
  const [activeTab, setActiveTab] = useState('accueil');

  if (!isLoggedIn) {
    if (authView === 'register') {
      return (
        <Register
          onRegister={() => setIsLoggedIn(true)}
          onSwitchToLogin={() => setAuthView('login')}
        />
      );
    }
    return (
      <Login
        onLogin={() => setIsLoggedIn(true)}
        onSwitchToRegister={() => setAuthView('register')}
      />
    );
  }

  const handleLogout = () => {
    setIsLoggedIn(false);
    setAuthView('login');
    setActiveTab('accueil');
  };

  return (
    <div className="mobile-container">
      {activeTab === 'accueil' && <Dashboard onNavigate={setActiveTab} />}
      {activeTab === 'stock' && <Stock />}
      {activeTab === 'caisse' && <Caisse />}
      {activeTab === 'credit' && <CreditList />}
      {activeTab === 'daman' && <DamanForm />}
      {activeTab === 'omar' && <ChatWindow />}
      {activeTab === 'prediction' && <Prediction onNavigate={setActiveTab} />}
      {activeTab === 'subscription' && <Subscription />}
      {activeTab === 'admin' && <SuperAdmin />}
      {activeTab === 'plus' && (
        <MenuPlus onNavigate={setActiveTab} onLogout={handleLogout} />
      )}

      <BottomNav
        activeTab={
          ['daman', 'omar', 'prediction', 'admin'].includes(activeTab)
            ? 'plus'
            : activeTab === 'subscription'
            ? 'accueil'
            : activeTab
        }
        setActiveTab={setActiveTab}
      />
    </div>
  );
}