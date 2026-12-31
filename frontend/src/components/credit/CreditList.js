import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { MessageCircle, FileText, QrCode, Plus } from 'lucide-react';
import './Credit.css';

const INITIAL_SALAF = [
  {
    id: 1,
    initials: 'AK',
    name: 'Ahmed K.',
    phone: '212600112233',
    amount: 850,
    since: 'Depuis 7 jours',
    history: [
      { id: 1, date: '13 Déc 2026', label: 'Achat épicerie', amount: '+500 DH' },
      { id: 2, date: '15 Déc 2026', label: 'Huile + Sucre', amount: '+350 DH' },
    ],
  },
  {
    id: 2,
    initials: 'YK',
    name: 'Youssef M.',
    phone: '212600445566',
    amount: 320,
    since: 'Depuis 3 jours',
    history: [
      { id: 1, date: '17 Déc 2026', label: 'Café + Thé', amount: '+320 DH' },
    ],
  },
];

const INITIAL_AMANA = [
  {
    id: 1,
    initials: 'FM',
    name: 'Fatima',
    item: '1 sac déposé le 12 Nov',
    status: 'En attente de retrait',
  },
];

export default function CreditList() {
  const { t, i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [tab, setTab] = useState('salaf');
  const [salafList, setSalafList] = useState(INITIAL_SALAF);
  const [amanaList, setAmanaList] = useState(INITIAL_AMANA);

  const [selectedHistory, setSelectedHistory] = useState(null);
  const [selectedQr, setSelectedQr] = useState(null);
  const [showAddModal, setShowAddModal] = useState(false);

  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('212600000000');
  const [newValue, setNewValue] = useState('');

  const handleWhatsApp = (client) => {
    const msg = `Salam ${client.name}, rappel amical pour le crédit (Salaf) de ${client.amount} DH chez OptimStock.`;
    window.open(
      `https://wa.me/${client.phone}?text=${encodeURIComponent(msg)}`,
      '_blank'
    );
  };

  const handleAddEntry = (e) => {
    e.preventDefault();
    if (!newName.trim() || !newValue.trim()) return;
    const initials = newName
      .trim()
      .split(' ')
      .map((w) => w[0])
      .join('')
      .slice(0, 2)
      .toUpperCase();

    if (tab === 'salaf') {
      const entry = {
        id: Date.now(),
        initials,
        name: newName.trim(),
        phone: newPhone.replace(/\D/g, '') || '212600000000',
        amount: Number(newValue) || 0,
        since: "Aujourd'hui",
        history: [
          {
            id: 1,
            date: "Aujourd'hui",
            label: 'Nouveau Salaf',
            amount: `+${newValue} DH`,
          },
        ],
      };
      setSalafList([entry, ...salafList]);
    } else {
      const entry = {
        id: Date.now(),
        initials,
        name: newName.trim(),
        item: newValue.trim(),
        status: 'En attente de retrait',
      };
      setAmanaList([entry, ...amanaList]);
    }

    setNewName('');
    setNewValue('');
    setShowAddModal(false);
  };

  return (
    <div className="credit-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="credit-header">
        <h2>{t('credit.title', 'Crédit et Amana')}</h2>
      </div>

      <div className="credit-tabs">
        <button
          type="button"
          className={tab === 'salaf' ? 'credit-tab active' : 'credit-tab'}
          onClick={() => setTab('salaf')}
        >
          Salaf
        </button>
        <button
          type="button"
          className={tab === 'amana' ? 'credit-tab active' : 'credit-tab'}
          onClick={() => setTab('amana')}
        >
          Amana
        </button>
      </div>

      {tab === 'salaf' && (
        <div className="credit-list">
          {salafList.map((client) => (
            <div key={client.id} className="credit-card">
              <div className="credit-card-top">
                <div className="credit-avatar">{client.initials}</div>
                <div>
                  <strong>{client.name}</strong>
                  <p>
                    Kayssalek {client.amount} DH • {client.since}
                  </p>
                </div>
              </div>
              <div className="credit-card-actions">
                <button
                  type="button"
                  className="btn-whatsapp"
                  onClick={() => handleWhatsApp(client)}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                >
                  <MessageCircle size={15} />
                  <span>Rappeler WhatsApp</span>
                </button>
                <button
                  type="button"
                  className="btn-history"
                  onClick={() => setSelectedHistory(client)}
                  style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '5px' }}
                >
                  <FileText size={15} />
                  <span>Voir Historique</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === 'amana' && (
        <div className="credit-list">
          {amanaList.map((item) => (
            <div key={item.id} className="credit-card">
              <div className="credit-card-top">
                <div className="credit-avatar">{item.initials}</div>
                <div>
                  <strong>{item.name}</strong>
                  <p>{item.item}</p>
                  <small style={{ color: '#0a4d3c', fontWeight: 600 }}>
                    {item.status}
                  </small>
                </div>
              </div>
              <button
                type="button"
                className="btn-generate-qr"
                onClick={() => setSelectedQr(item)}
                style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
              >
                <QrCode size={16} />
                <span>Générer Reçu QR</span>
              </button>
            </div>
          ))}
        </div>
      )}

      <button
        type="button"
        className="btn-add-credit"
        onClick={() => setShowAddModal(true)}
        style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}
      >
        <Plus size={18} />
        <span>Salaf Jdid / Amana Jdida</span>
      </button>

      {selectedHistory && (
        <div className="modal-overlay" onClick={() => setSelectedHistory(null)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>Historique — {selectedHistory.name}</h3>
            <p style={{ fontSize: '12px', color: '#64748b', marginBottom: '10px' }}>
              Total actuel : <strong>{selectedHistory.amount} DH</strong>
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', marginBottom: '14px' }}>
              {selectedHistory.history.map((h) => (
                <div
                  key={h.id}
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    background: '#f8fafc',
                    padding: '8px 10px',
                    borderRadius: '10px',
                    fontSize: '12px',
                  }}
                >
                  <span>
                    <strong>{h.label}</strong>
                    <br />
                    <small style={{ color: '#64748b' }}>{h.date}</small>
                  </span>
                  <strong style={{ color: '#0a4d3c' }}>{h.amount}</strong>
                </div>
              ))}
            </div>
            <button
              type="button"
              className="btn-outline"
              style={{ width: '100%' }}
              onClick={() => setSelectedHistory(null)}
            >
              Fermer
            </button>
          </div>
        </div>
      )}

      {selectedQr && (
        <div className="modal-overlay" onClick={() => setSelectedQr(null)}>
          <div
            className="modal-card printable-receipt"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 style={{ textAlign: 'center', color: '#0a4d3c' }}>
              Reçu Amana — OptimStock
            </h3>
            <div style={{ textAlign: 'center', margin: '12px 0' }}>
              <img
                src={`https://api.qrserver.com/v1/create-qr-code/?size=140x140&data=${encodeURIComponent(
                  `OptimStock Amana | ${selectedQr.name} | ${selectedQr.item}`
                )}`}
                alt="QR Code Amana"
                style={{ width: '140px', height: '140px', borderRadius: '8px' }}
              />
            </div>
            <p style={{ fontSize: '12px', textAlign: 'center', marginBottom: '12px' }}>
              <strong>{selectedQr.name}</strong>
              <br />
              {selectedQr.item}
              <br />
              <span style={{ color: '#0a4d3c' }}>{selectedQr.status}</span>
            </p>
            <div className="modal-actions no-print">
              <button
                type="button"
                className="btn-primary"
                onClick={() => window.print()}
              >
                Imprimer / PDF
              </button>
              <button
                type="button"
                className="btn-outline"
                onClick={() => setSelectedQr(null)}
              >
                Fermer
              </button>
            </div>
          </div>
        </div>
      )}

      {showAddModal && (
        <div className="modal-overlay" onClick={() => setShowAddModal(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{tab === 'salaf' ? 'Salaf Jdid' : 'Amana Jdida'}</h3>
            <form onSubmit={handleAddEntry}>
              <input
                type="text"
                className="modal-input"
                placeholder="Nom du client"
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
              {tab === 'salaf' && (
                <input
                  type="tel"
                  className="modal-input"
                  placeholder="Téléphone (ex: 212600112233)"
                  value={newPhone}
                  onChange={(e) => setNewPhone(e.target.value)}
                />
              )}
              <input
                type={tab === 'salaf' ? 'number' : 'text'}
                className="modal-input"
                placeholder={
                  tab === 'salaf'
                    ? 'Montant (DH)'
                    : 'Description (ex: 1 sac déposé)'
                }
                value={newValue}
                onChange={(e) => setNewValue(e.target.value)}
                required
              />
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  Enregistrer
                </button>
                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => setShowAddModal(false)}
                >
                  Fermer
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}