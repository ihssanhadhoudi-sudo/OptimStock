import React from 'react';
import { useTranslation } from 'react-i18next';
import { Home, Package, ReceiptText, Handshake, MoreHorizontal } from 'lucide-react';
import './BottomNav.css';

export default function BottomNav({ activeTab, setActiveTab }) {
  const { t } = useTranslation();

  const items = [
    { id: 'accueil', label: t('nav.home', 'Accueil'), icon: <Home size={20} /> },
    { id: 'stock', label: t('nav.stock', 'Stock'), icon: <Package size={20} /> },
    { id: 'caisse', label: t('nav.caisse', 'Caisse'), icon: <ReceiptText size={20} /> },
    { id: 'credit', label: t('nav.credit', 'Crédit'), icon: <Handshake size={20} /> },
    { id: 'plus', label: t('nav.plus', 'Plus'), icon: <MoreHorizontal size={20} /> },
  ];

  return (
    <nav className="bottom-nav">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`nav-item ${activeTab === item.id ? 'active' : ''}`}
          onClick={() => setActiveTab(item.id)}
        >
          <span className="nav-icon">{item.icon}</span>
          <span className="nav-label">{item.label}</span>
        </button>
      ))}
    </nav>
  );
}