import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import {
  ScanBarcode,
  ShoppingCart,
  Trash2,
  Plus,
  Minus,
  Percent,
  ReceiptText,
  Printer,
  Droplets,
  Package,
  Leaf,
  Milk,
  Wheat,
  Coffee,
} from 'lucide-react';
import './Caisse.css';

const PRODUCTS = [
  { id: 1, name: 'Huile 1L', price: 25, category: 'huile' },
  { id: 2, name: 'Sucre 1kg', price: 14, category: 'sucre' },
  { id: 3, name: 'Thé Vert', price: 32, category: 'the' },
  { id: 4, name: 'Lait UHT', price: 12, category: 'lait' },
  { id: 5, name: 'Farine 1kg', price: 18, category: 'farine' },
  { id: 6, name: 'Café Moulu', price: 28, category: 'cafe' },
];

function getProductIcon(category) {
  switch (category) {
    case 'huile':
      return <Droplets size={18} color="#0a4d3c" />;
    case 'the':
      return <Leaf size={18} color="#0a4d3c" />;
    case 'lait':
      return <Milk size={18} color="#0a4d3c" />;
    case 'farine':
      return <Wheat size={18} color="#0a4d3c" />;
    case 'cafe':
      return <Coffee size={18} color="#0a4d3c" />;
    default:
      return <Package size={18} color="#0a4d3c" />;
  }
}

export default function Caisse() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [cart, setCart] = useState([]);
  const [discountApplied, setDiscountApplied] = useState(false);
  const [showInvoice, setShowInvoice] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.id === id ? { ...item, qty: item.qty + delta } : item
        )
        .filter((item) => item.qty > 0)
    );
  };

  const handleScanSimulate = () => {
    const randomProduct = PRODUCTS[Math.floor(Math.random() * PRODUCTS.length)];
    addToCart(randomProduct);
  };

  const clearCart = () => {
    setCart([]);
    setDiscountApplied(false);
  };

  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const discount = discountApplied ? subtotal * 0.1 : 0;
  const total = subtotal - discount;

  return (
    <div className="caisse-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="caisse-header">
        <h2>{isRTL ? 'الصندوق (POS)' : 'Caisse (POS)'}</h2>
        <button
          type="button"
          className="btn-scan"
          onClick={handleScanSimulate}
          style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
        >
          <ScanBarcode size={18} />
          <span>{isRTL ? 'سكان' : 'Scanner'}</span>
        </button>
      </div>

      <div className="caisse-catalog">
        {PRODUCTS.map((p) => (
          <button
            key={p.id}
            type="button"
            className="catalog-card"
            onClick={() => addToCart(p)}
          >
            <div className="catalog-icon">{getProductIcon(p.category)}</div>
            <strong>{p.name}</strong>
            <span>{p.price} DH</span>
          </button>
        ))}
      </div>

      <div className="caisse-cart">
        <div className="cart-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
            <ShoppingCart size={18} color="#0a4d3c" />
            <strong>
              {isRTL ? 'السلة' : 'Panier'} ({cart.reduce((s, i) => s + i.qty, 0)})
            </strong>
          </div>
          {cart.length > 0 && (
            <button type="button" className="btn-clear-cart" onClick={clearCart}>
              <Trash2 size={15} />
            </button>
          )}
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <p className="cart-empty">
              {isRTL ? 'السلة خاوية، اختار منتج' : 'Panier vide — sélectionnez un produit'}
            </p>
          ) : (
            cart.map((item) => (
              <div key={item.id} className="cart-row">
                <div>
                  <strong>{item.name}</strong>
                  <small>{item.price} DH</small>
                </div>
                <div className="cart-qty-controls">
                  <button type="button" onClick={() => updateQty(item.id, -1)}>
                    <Minus size={14} />
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" onClick={() => updateQty(item.id, 1)}>
                    <Plus size={14} />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="cart-summary">
          <div className="summary-actions">
            <button
              type="button"
              className={`btn-discount ${discountApplied ? 'active' : ''}`}
              onClick={() => setDiscountApplied(!discountApplied)}
              style={{ display: 'inline-flex', alignItems: 'center', gap: '4px' }}
            >
              <Percent size={14} />
              <span>{isRTL ? 'تخفيض -10%' : 'Remise -10%'}</span>
            </button>
          </div>

          <div className="summary-total">
            <span>{isRTL ? 'المجموع:' : 'Total :'}</span>
            <strong>{total.toFixed(2)} DH</strong>
          </div>

          <button
            type="button"
            className="btn-checkout"
            disabled={cart.length === 0}
            onClick={() => setShowInvoice(true)}
            style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
          >
            <ReceiptText size={18} />
            <span>{isRTL ? 'إصدار الفاتورة' : 'Encaisser / Facture'}</span>
          </button>
        </div>
      </div>

      {showInvoice && (
        <div className="modal-overlay" onClick={() => setShowInvoice(false)}>
          <div
            className="modal-card printable-receipt"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ textAlign: 'center', color: '#0a4d3c', marginBottom: '4px' }}>
              Facture — OptimStock
            </h3>
            <p style={{ textAlign: 'center', fontSize: '11px', color: '#64748b', marginBottom: '12px' }}>
              Magasin Derb-Omar • Casablanca
            </p>

            <div className="invoice-lines">
              {cart.map((item) => (
                <div key={item.id} className="invoice-row">
                  <span>
                    {item.qty}x {item.name}
                  </span>
                  <strong>{(item.price * item.qty).toFixed(2)} DH</strong>
                </div>
              ))}
            </div>

            {discountApplied && (
              <div className="invoice-row" style={{ color: '#0a4d3c' }}>
                <span>Remise (-10%)</span>
                <strong>-{discount.toFixed(2)} DH</strong>
              </div>
            )}

            <div className="invoice-total">
              <span>Total</span>
              <strong>{total.toFixed(2)} DH</strong>
            </div>

            <div className="modal-actions no-print">
              <button
                type="button"
                className="btn-primary"
                onClick={() => window.print()}
                style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}
              >
                <Printer size={16} />
                <span>Imprimer / PDF</span>
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => {
                  setShowInvoice(false);
                  clearCart();
                }}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}