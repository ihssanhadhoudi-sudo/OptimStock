import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ShieldCheck,
  Store,
  Users,
  Wallet,
  Search,
  CheckCircle2,
  Ban,
} from 'lucide-react';
import './SuperAdmin.css';

const INITIAL_STORES = [
  { id: 1, name: 'Magasin Derb-Omar', owner: 'Hassan', city: 'Casablanca', plan: 'PRO', mrr: 199, active: true },
  { id: 2, name: 'Épicerie Al Amal', owner: 'Youssef', city: 'Rabat', plan: 'BASIQUE', mrr: 99, active: true },
  { id: 3, name: 'Dépôt Maârif', owner: 'Karim', city: 'Casablanca', plan: 'PREMIUM', mrr: 349, active: true },
  { id: 4, name: 'Hanout Salam', owner: 'Omar', city: 'Tanger', plan: 'BASIQUE', mrr: 99, active: false },
];

export default function SuperAdmin() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [stores, setStores] = useState(INITIAL_STORES);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('tous');

  const toggleStoreStatus = (id) => {
    setStores((prev) =>
      prev.map((s) => (s.id === id ? { ...s, active: !s.active } : s))
    );
  };

  const activeCount = stores.filter((s) => s.active).length;
  const totalMRR = stores
    .filter((s) => s.active)
    .reduce((sum, s) => sum + s.mrr, 0);

  const filtered = stores.filter((s) => {
    const matchSearch =
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.city.toLowerCase().includes(search.toLowerCase()) ||
      s.owner.toLowerCase().includes(search.toLowerCase());
    if (filter === 'actifs') return matchSearch && s.active;
    if (filter === 'suspendus') return matchSearch && !s.active;
    return matchSearch;
  });

  return (
    <div className="admin-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="admin-header">
        <div className="admin-header-title">
          <ShieldCheck size={20} />
          <h2>{isRTL ? 'إدارة المنصة (Super Admin)' : 'Super Admin OptimStock'}</h2>
        </div>
        <p>{isRTL ? 'إحصائيات عامة وإدارة المحلات' : 'Statistiques globales & magasins'}</p>
      </div>

      {/* KPIs Globaux */}
      <div className="admin-kpis">
        <div className="admin-kpi-card">
          <Store size={18} color="#0a4d3c" />
          <strong>{activeCount}/{stores.length}</strong>
          <span>{isRTL ? 'محلات نشطة' : 'Magasins actifs'}</span>
        </div>
        <div className="admin-kpi-card">
          <Wallet size={18} color="#0a4d3c" />
          <strong>{totalMRR} DH</strong>
          <span>{isRTL ? 'مداخيل الشهر' : 'MRR / mois'}</span>
        </div>
        <div className="admin-kpi-card">
          <Users size={18} color="#0a4d3c" />
          <strong>{stores.length * 3}</strong>
          <span>{isRTL ? 'المستخدمين' : 'Utilisateurs'}</span>
        </div>
      </div>

      {/* Recherche */}
      <div className="admin-search-box">
        <Search size={17} color="#64748b" />
        <input
          type="text"
          placeholder={isRTL ? 'قلب على محل أو مدينة...' : 'Rechercher un magasin ou une ville...'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {/* Filtres */}
      <div className="admin-filters">
        <button
          type="button"
          className={filter === 'tous' ? 'admin-filter-btn active' : 'admin-filter-btn'}
          onClick={() => setFilter('tous')}
        >
          {isRTL ? 'الكل' : 'Tous'}
        </button>
        <button
          type="button"
          className={filter === 'actifs' ? 'admin-filter-btn active' : 'admin-filter-btn'}
          onClick={() => setFilter('actifs')}
        >
          {isRTL ? 'نشط' : 'Actifs'}
        </button>
        <button
          type="button"
          className={filter === 'suspendus' ? 'admin-filter-btn active' : 'admin-filter-btn'}
          onClick={() => setFilter('suspendus')}
        >
          {isRTL ? 'موقوف' : 'Suspendus'}
        </button>
      </div>

      {/* Liste des magasins */}
      <div className="admin-store-list">
        {filtered.map((store) => (
          <div key={store.id} className="admin-store-card">
            <div className="admin-store-top">
              <div>
                <strong>{store.name}</strong>
                <small>{store.owner} • {store.city}</small>
              </div>
              <span className={`admin-plan-badge plan-${store.plan.toLowerCase()}`}>
                {store.plan}
              </span>
            </div>

            <div className="admin-store-bottom">
              <span className={`admin-status ${store.active ? 'ok' : 'off'}`}>
                {store.active
                  ? isRTL ? 'نشط' : 'Actif'
                  : isRTL ? 'موقوف' : 'Suspendu'}
                {' • '}
                {store.mrr} DH/mois
              </span>

              <button
                type="button"
                className={`btn-toggle-store ${store.active ? 'suspend' : 'activate'}`}
                onClick={() => toggleStoreStatus(store.id)}
              >
                {store.active ? (
                  <>
                    <Ban size={13} />
                    <span>{isRTL ? 'إيقاف' : 'Suspendre'}</span>
                  </>
                ) : (
                  <>
                    <CheckCircle2 size={13} />
                    <span>{isRTL ? 'تفعيل' : 'Activer'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}