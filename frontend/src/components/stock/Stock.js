import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  Search,
  Droplets,
  Package,
  Leaf,
  Milk,
  Wheat,
  Coffee,
  Plus,
} from 'lucide-react';
import './Stock.css';

const INITIAL_PRODUCTS = [
  { id: 1, name: 'Huile 1L', qty: 0, price: 25, category: 'huile', expiring: false },
  { id: 2, name: 'Sucre 1kg', qty: 18, price: 14, category: 'sucre', expiring: false },
  { id: 3, name: 'Thé Vert', qty: 0, price: 32, category: 'the', expiring: false },
  { id: 4, name: 'Lait UHT', qty: 6, price: 12, category: 'lait', expiring: true },
  { id: 5, name: 'Farine 1kg', qty: 24, price: 18, category: 'farine', expiring: false },
  { id: 6, name: 'Café Moulu', qty: 4, price: 28, category: 'cafe', expiring: true },
];

function getProductIcon(category) {
  switch (category) {
    case 'huile':
      return <Droplets size={20} color="#0a4d3c" />;
    case 'the':
      return <Leaf size={20} color="#0a4d3c" />;
    case 'lait':
      return <Milk size={20} color="#0a4d3c" />;
    case 'farine':
      return <Wheat size={20} color="#0a4d3c" />;
    case 'cafe':
      return <Coffee size={20} color="#0a4d3c" />;
    default:
      return <Package size={20} color="#0a4d3c" />;
  }
}

export default function Stock() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [products, setProducts] = useState(INITIAL_PRODUCTS);
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('tous');
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newQty, setNewQty] = useState('');
  const [newPrice, setNewPrice] = useState('');

  const filtered = products.filter((p) => {
    const matchSearch = p.name.toLowerCase().includes(search.toLowerCase());
    if (filter === 'rupture') return matchSearch && p.qty === 0;
    if (filter === 'expire') return matchSearch && p.expiring;
    return matchSearch;
  });

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setProducts([
      {
        id: Date.now(),
        name: newName.trim(),
        qty: Number(newQty) || 0,
        price: Number(newPrice) || 0,
        category: 'default',
        expiring: false,
      },
      ...products,
    ]);
    setNewName('');
    setNewQty('');
    setNewPrice('');
    setShowAdd(false);
  };

  return (
    <div className="stock-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="stock-header">
        <h2>{isRTL ? 'إدارة السطوك' : 'Gestion du Stock'}</h2>
        <p>{isRTL ? 'تتبع مباشر' : 'Suivi en temps réel'}</p>
      </div>

      <div className="stock-search-box" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <Search size={18} color="#64748b" />
        <input
          type="text"
          placeholder={isRTL ? 'قلب على منتج...' : 'Rechercher un produit...'}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          style={{ border: 'none', outline: 'none', flex: 1, background: 'transparent' }}
        />
      </div>

      <div className="stock-filters">
        <button
          type="button"
          className={filter === 'tous' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('tous')}
        >
          {isRTL ? 'الكل' : 'Tous'}
        </button>
        <button
          type="button"
          className={filter === 'rupture' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('rupture')}
        >
          {isRTL ? 'مسالي' : 'Rupture'}
        </button>
        <button
          type="button"
          className={filter === 'expire' ? 'filter-btn active' : 'filter-btn'}
          onClick={() => setFilter('expire')}
        >
          {isRTL ? 'قريب يسالي' : 'Expire bientôt'}
        </button>
      </div>

      <button
        type="button"
        className="btn-add-product"
        onClick={() => setShowAdd(true)}
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
      >
        <Plus size={18} />
        <span>{isRTL ? 'إضافة منتج' : 'Ajouter un produit'}</span>
      </button>

      <div className="stock-list">
        {filtered.map((p) => {
          let badgeClass = 'badge-ok';
          let badgeText = isRTL ? 'متوفر' : 'En stock';
          if (p.qty === 0) {
            badgeClass = 'badge-danger';
            badgeText = isRTL ? 'مسالي' : 'Rupture';
          } else if (p.expiring) {
            badgeClass = 'badge-warn';
            badgeText = isRTL ? 'أقل من 5 أيام' : 'Expire < 5j';
          }

          return (
            <div key={p.id} className="stock-card">
              <div className="stock-card-left">
                <div className="stock-emoji">{getProductIcon(p.category)}</div>
                <div>
                  <strong>{p.name}</strong>
                  <p>
                    {p.qty} pcs • {p.price} DH
                  </p>
                </div>
              </div>
              <span className={`stock-badge ${badgeClass}`}>{badgeText}</span>
            </div>
          );
        })}
      </div>

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{isRTL ? 'إضافة منتج جديد' : 'Ajouter un produit'}</h3>
            <form onSubmit={handleAddProduct} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                className="modal-input"
                placeholder={isRTL ? 'اسم المنتج' : 'Nom du produit'}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
              <input
                type="number"
                className="modal-input"
                placeholder={isRTL ? 'الكمية' : 'Quantité (pcs)'}
                value={newQty}
                onChange={(e) => setNewQty(e.target.value)}
              />
              <input
                type="number"
                className="modal-input"
                placeholder={isRTL ? 'الثمن (DH)' : 'Prix (DH)'}
                value={newPrice}
                onChange={(e) => setNewPrice(e.target.value)}
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {isRTL ? 'حفظ' : 'Enregistrer'}
                </button>
                <button type="button" className="btn-outline" onClick={() => setShowAdd(false)}>
                  {isRTL ? 'إغلاق' : 'Fermer'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}