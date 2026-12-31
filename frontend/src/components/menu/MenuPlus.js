import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Bot,
  ReceiptText,
  TrendingUp,
  ShieldCheck,
  Truck,
  Store,
  ShoppingCart,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import './MenuPlus.css';

const INITIAL_SUPPLIERS = [
  { id: 1, name: 'Grossiste Lesieur', category: 'Huiles', phone: '212600112233' },
  { id: 2, name: 'Dépôt Cosumar', category: 'Sucre', phone: '212600445566' },
  { id: 3, name: 'Distributeur Thé Sultan', category: 'Thé & Café', phone: '212600778899' },
];

const INITIAL_STORES = [
  { id: 1, name: 'Magasin Derb-Omar', city: 'Casablanca', stock: '142 produits' },
  { id: 2, name: 'Dépôt Sbata', city: 'Casablanca', stock: '85 produits' },
];

const B2B_PRODUCTS = [
  { id: 1, name: 'Carton Huile 1L (x12)', price: 240, supplier: 'Grossiste Lesieur' },
  { id: 2, name: 'Sac Sucre 50kg', price: 310, supplier: 'Dépôt Cosumar' },
  { id: 3, name: 'Pack Thé 200g (x20)', price: 480, supplier: 'Thé Sultan' },
];

export default function MenuPlus({ onNavigate, onLogout }) {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [activeModal, setActiveModal] = useState(null);
  const [suppliers, setSuppliers] = useState(INITIAL_SUPPLIERS);
  const [newSupplierName, setNewSupplierName] = useState('');
  const [newSupplierCat, setNewSupplierCat] = useState('');
  const [activeStoreId, setActiveStoreId] = useState(1);
  const [storeName, setStoreName] = useState('Magasin Derb-Omar');
  const [notifEnabled, setNotifEnabled] = useState(true);
  const [toast, setToast] = useState('');

  const ArrowIcon = isRTL ? ChevronLeft : ChevronRight;

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleAddSupplier = (e) => {
    e.preventDefault();
    if (!newSupplierName.trim()) return;
    setSuppliers([
      {
        id: Date.now(),
        name: newSupplierName.trim(),
        category: newSupplierCat.trim() || 'Général',
        phone: '212600000000',
      },
      ...suppliers,
    ]);
    setNewSupplierName('');
    setNewSupplierCat('');
    showToast(isRTL ? 'تمت إضافة المورد بنجاح' : 'Fournisseur ajouté !');
  };

  return (
    <div className="menu-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="menu-header">
        <h2>{t('menu.title')}</h2>
        <p>{t('menu.subtitle')}</p>
      </div>

      {toast && <div className="menu-toast">{toast}</div>}

      <div className="menu-list">
        <div className="menu-section-title">{t('menu.quickAccess')}</div>

        <button type="button" className="menu-item" onClick={() => onNavigate('omar')}>
          <span className="menu-item-left">
            <span className="menu-icon"><Bot size={18} /></span>
            <span>{t('menu.omar')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => onNavigate('daman')}>
          <span className="menu-item-left">
            <span className="menu-icon"><ReceiptText size={18} /></span>
            <span>{t('menu.daman')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => onNavigate('prediction')}>
          <span className="menu-item-left">
            <span className="menu-icon"><TrendingUp size={18} /></span>
            <span>{isRTL ? 'توقعات الأسبوع المقبل' : 'Prédiction Semaine Prochaine'}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <div className="menu-section-title">OptimStock</div>

        <button type="button" className="menu-item" onClick={() => onNavigate('admin')}>
          <span className="menu-item-left">
            <span className="menu-icon"><ShieldCheck size={18} /></span>
            <span>{isRTL ? 'إدارة المنصة (Super Admin)' : 'Super Admin OptimStock'}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => setActiveModal('suppliers')}>
          <span className="menu-item-left">
            <span className="menu-icon"><Truck size={18} /></span>
            <span>{t('menu.suppliers')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => setActiveModal('stores')}>
          <span className="menu-item-left">
            <span className="menu-icon"><Store size={18} /></span>
            <span>{t('menu.multiStore')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => setActiveModal('marketplace')}>
          <span className="menu-item-left">
            <span className="menu-icon"><ShoppingCart size={18} /></span>
            <span>{t('menu.marketplace')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => setActiveModal('settings')}>
          <span className="menu-item-left">
            <span className="menu-icon"><Settings size={18} /></span>
            <span>{t('menu.settings')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item" onClick={() => setActiveModal('help')}>
          <span className="menu-item-left">
            <span className="menu-icon"><HelpCircle size={18} /></span>
            <span>{t('menu.help')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>

        <button type="button" className="menu-item logout" onClick={onLogout}>
          <span className="menu-item-left">
            <span className="menu-icon"><LogOut size={18} /></span>
            <span>{t('menu.logout')}</span>
          </span>
          <ArrowIcon size={18} className="menu-arrow-icon" />
        </button>
      </div>

      {/* Modal Fournisseurs */}
      {activeModal === 'suppliers' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('menu.suppliers')}</h3>
            <form onSubmit={handleAddSupplier} className="menu-modal-form">
              <input
                type="text"
                className="modal-input"
                placeholder={isRTL ? 'اسم المورد' : 'Nom du fournisseur'}
                value={newSupplierName}
                onChange={(e) => setNewSupplierName(e.target.value)}
                required
              />
              <input
                type="text"
                className="modal-input"
                placeholder={isRTL ? 'الفئة (مثال: زيت)' : 'Catégorie (ex: Huiles)'}
                value={newSupplierCat}
                onChange={(e) => setNewSupplierCat(e.target.value)}
              />
              <button type="submit" className="btn-primary" style={{ width: '100%' }}>
                {isRTL ? '+ إضافة مورد' : '+ Ajouter'}
              </button>
            </form>
            <div className="menu-modal-list">
              {suppliers.map((s) => (
                <div key={s.id} className="menu-modal-row">
                  <div>
                    <strong>{s.name}</strong>
                    <small>{s.category}</small>
                  </div>
                  <button
                    type="button"
                    className="btn-mini-wa"
                    onClick={() => window.open(`https://wa.me/${s.phone}`, '_blank')}
                  >
                    WhatsApp
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="btn-outline" style={{ width: '100%' }} onClick={() => setActiveModal(null)}>
              {isRTL ? 'إغلاق' : 'Fermer'}
            </button>
          </div>
        </div>
      )}

      {/* Modal Multi-dépôt */}
      {activeModal === 'stores' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('menu.multiStore')}</h3>
            <div className="menu-modal-list">
              {INITIAL_STORES.map((store) => (
                <div
                  key={store.id}
                  className={`menu-modal-row clickable ${activeStoreId === store.id ? 'selected' : ''}`}
                  onClick={() => {
                    setActiveStoreId(store.id);
                    showToast(`${store.name} activé`);
                  }}
                >
                  <div>
                    <strong>{store.name}</strong>
                    <small>{store.city} • {store.stock}</small>
                  </div>
                  {activeStoreId === store.id && <span className="menu-lang-badge">Actif</span>}
                </div>
              ))}
            </div>
            <button type="button" className="btn-outline" style={{ width: '100%' }} onClick={() => setActiveModal(null)}>
              {isRTL ? 'إغلاق' : 'Fermer'}
            </button>
          </div>
        </div>
      )}

      {/* Modal Marketplace B2B */}
      {activeModal === 'marketplace' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('menu.marketplace')}</h3>
            <div className="menu-modal-list">
              {B2B_PRODUCTS.map((p) => (
                <div key={p.id} className="menu-modal-row">
                  <div>
                    <strong>{p.name}</strong>
                    <small>{p.supplier} • {p.price} DH</small>
                  </div>
                  <button
                    type="button"
                    className="btn-mini-wa"
                    onClick={() => showToast(`Commande envoyée : ${p.name}`)}
                  >
                    {isRTL ? 'طلب' : 'Commander'}
                  </button>
                </div>
              ))}
            </div>
            <button type="button" className="btn-outline" style={{ width: '100%' }} onClick={() => setActiveModal(null)}>
              {isRTL ? 'إغلاق' : 'Fermer'}
            </button>
          </div>
        </div>
      )}

      {/* Modal Paramètres */}
      {activeModal === 'settings' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('menu.settings')}</h3>
            <div className="menu-modal-form">
              <label className="menu-label">{isRTL ? 'اسم المحل' : 'Nom du magasin'}</label>
              <input
                type="text"
                className="modal-input"
                value={storeName}
                onChange={(e) => setStoreName(e.target.value)}
              />
              <label className="menu-switch-row">
                <span>{isRTL ? 'تنبيهات السطوك' : 'Alertes de stock'}</span>
                <input
                  type="checkbox"
                  checked={notifEnabled}
                  onChange={(e) => setNotifEnabled(e.target.checked)}
                />
              </label>
              <button
                type="button"
                className="btn-primary"
                style={{ width: '100%' }}
                onClick={() => {
                  setActiveModal(null);
                  showToast(isRTL ? 'تم حفظ الإعدادات' : 'Paramètres enregistrés');
                }}
              >
                {isRTL ? 'حفظ' : 'Enregistrer'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Modal Aide */}
      {activeModal === 'help' && (
        <div className="modal-overlay" onClick={() => setActiveModal(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{t('menu.help')}</h3>
            <p className="menu-help-text">
              {isRTL
                ? 'عندك شي سؤال أو مشكل فالتطبيق؟ تواصل معانا مباشرة على واتساب.'
                : "Besoin d'aide avec OptimStock ? Notre équipe est disponible sur WhatsApp."}
            </p>
            <button
              type="button"
              className="btn-primary"
              style={{ width: '100%', marginBottom: '8px' }}
              onClick={() =>
                window.open(
                  'https://wa.me/212600000000?text=' +
                    encodeURIComponent('Bonjour support OptimStock, j’ai besoin d’aide.'),
                  '_blank'
                )
              }
            >
              {isRTL ? 'تواصل عبر واتساب' : 'Contacter le support WhatsApp'}
            </button>
            <button type="button" className="btn-outline" style={{ width: '100%' }} onClick={() => setActiveModal(null)}>
              {isRTL ? 'إغلاق' : 'Fermer'}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}