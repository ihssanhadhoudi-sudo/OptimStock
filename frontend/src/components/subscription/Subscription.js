import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Crown, Check, Users, UserPlus, Trash2 } from 'lucide-react';
import './Subscription.css';

const PLANS = [
  {
    id: 'basique',
    name: 'BASIQUE',
    price: 99,
    featuresFr: ['1 magasin', 'Stock & Caisse (POS)', 'Support WhatsApp'],
    featuresAr: ['محل واحد', 'السطوك والصندوق', 'دعم واتساب'],
  },
  {
    id: 'pro',
    name: 'PRO',
    price: 199,
    popular: true,
    featuresFr: ['Jusqu’à 3 magasins', 'Assistant Omar & Prédictions', 'Crédit / Salaf & Amana illimité'],
    featuresAr: ['حتى 3 محلات', 'المساعد عمر والتوقعات', 'السلف والأمانة غير محدود'],
  },
  {
    id: 'premium',
    name: 'PREMIUM',
    price: 349,
    featuresFr: ['Multi-dépôt illimité', 'Marketplace B2B prioritaire', 'Équipe illimitée & Export PDF'],
    featuresAr: ['مخازن غير محدودة', 'سوق B2B بأولوية', 'فريق غير محدود وتصدير PDF'],
  },
];

const INITIAL_TEAM = [
  { id: 1, name: 'Hassan', role: 'Gérant', phone: '06 00 11 22 33' },
  { id: 2, name: 'Karim', role: 'Caissier', phone: '06 00 44 55 66' },
];

export default function Subscription() {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [tab, setTab] = useState('plans');
  const [activePlan, setActivePlan] = useState('pro');
  const [team, setTeam] = useState(INITIAL_TEAM);
  const [showAdd, setShowAdd] = useState(false);
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('Caissier');
  const [toast, setToast] = useState('');

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(''), 2500);
  };

  const handleSelectPlan = (plan) => {
    setActivePlan(plan.id);
    showToast(
      isRTL
        ? `تم تفعيل باقة ${plan.name}`
        : `Offre ${plan.name} activée !`
    );
  };

  const handleAddMember = (e) => {
    e.preventDefault();
    if (!newName.trim()) return;
    setTeam([
      ...team,
      {
        id: Date.now(),
        name: newName.trim(),
        role: newRole,
        phone: '06 00 00 00 00',
      },
    ]);
    setNewName('');
    setNewRole('Caissier');
    setShowAdd(false);
    showToast(isRTL ? 'تمت إضافة العضو' : 'Membre ajouté à l’équipe');
  };

  const handleRemoveMember = (id) => {
    setTeam(team.filter((m) => m.id !== id));
  };

  return (
    <div className="sub-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="sub-header">
        <h2>{isRTL ? 'الاشتراكات والفريق' : 'Abonnements et Équipe'}</h2>
        <p>{isRTL ? 'طور محلك وإدارة فريقك' : 'Gérez votre offre et vos collaborateurs'}</p>
      </div>

      {toast && <div className="sub-toast">{toast}</div>}

      <div className="sub-tabs">
        <button
          type="button"
          className={tab === 'plans' ? 'sub-tab active' : 'sub-tab'}
          onClick={() => setTab('plans')}
        >
          <Crown size={15} />
          <span>{isRTL ? 'الباقات' : 'Abonnements'}</span>
        </button>
        <button
          type="button"
          className={tab === 'team' ? 'sub-tab active' : 'sub-tab'}
          onClick={() => setTab('team')}
        >
          <Users size={15} />
          <span>{isRTL ? 'الفريق' : 'Équipe'} ({team.length})</span>
        </button>
      </div>

      {tab === 'plans' ? (
        <div className="plans-list">
          {PLANS.map((plan) => {
            const isCurrent = activePlan === plan.id;
            const features = isRTL ? plan.featuresAr : plan.featuresFr;

            return (
              <div
                key={plan.id}
                className={`plan-card ${isCurrent ? 'current' : ''} ${plan.popular ? 'popular' : ''}`}
              >
                <div className="plan-top">
                  <div>
                    <strong className="plan-name">{plan.name}</strong>
                    {plan.popular && (
                      <span className="plan-badge-pop">
                        {isRTL ? 'الأكثر طلباً' : 'Populaire'}
                      </span>
                    )}
                  </div>
                  <div className="plan-price">
                    <strong>{plan.price} DH</strong>
                    <span>/{isRTL ? 'شهر' : 'mois'}</span>
                  </div>
                </div>

                <ul className="plan-features">
                  {features.map((f, idx) => (
                    <li key={idx}>
                      <Check size={14} color="#0a4d3c" />
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  className={isCurrent ? 'btn-plan active' : 'btn-plan'}
                  onClick={() => handleSelectPlan(plan)}
                >
                  {isCurrent
                    ? isRTL ? 'الباقة الحالية' : 'Offre actuelle'
                    : isRTL ? 'اختيار الباقة' : 'Choisir cette offre'}
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="team-section">
          <button
            type="button"
            className="btn-add-member"
            onClick={() => setShowAdd(true)}
          >
            <UserPlus size={16} />
            <span>{isRTL ? 'إضافة عضو جديد' : 'Ajouter un membre'}</span>
          </button>

          <div className="team-list">
            {team.map((member) => (
              <div key={member.id} className="team-card">
                <div className="team-left">
                  <div className="team-avatar">
                    {member.name.slice(0, 1).toUpperCase()}
                  </div>
                  <div>
                    <strong>{member.name}</strong>
                    <small>{member.role} • {member.phone}</small>
                  </div>
                </div>
                {member.role !== 'Gérant' && (
                  <button
                    type="button"
                    className="btn-remove-member"
                    onClick={() => handleRemoveMember(member.id)}
                  >
                    <Trash2 size={15} />
                  </button>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {showAdd && (
        <div className="modal-overlay" onClick={() => setShowAdd(false)}>
          <div className="modal-card" onClick={(e) => e.stopPropagation()}>
            <h3>{isRTL ? 'إضافة عضو للفريق' : 'Nouveau membre'}</h3>
            <form onSubmit={handleAddMember} style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <input
                type="text"
                className="modal-input"
                placeholder={isRTL ? 'الاسم' : 'Nom du membre'}
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                required
              />
              <select
                className="modal-input"
                value={newRole}
                onChange={(e) => setNewRole(e.target.value)}
              >
                <option value="Caissier">Caissier</option>
                <option value="Magasinier">Magasinier</option>
                <option value="Gérant">Gérant</option>
              </select>
              <div className="modal-actions">
                <button type="submit" className="btn-primary">
                  {isRTL ? 'إضافة' : 'Ajouter'}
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