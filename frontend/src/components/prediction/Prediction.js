import React from 'react';
import { useTranslation } from 'react-i18next';
import {
  TrendingUp,
  AlertTriangle,
  Sparkles,
  ArrowRight,
  ArrowLeft,
} from 'lucide-react';
import './Prediction.css';

const WEEKLY_DATA = [
  { dayFr: 'Lun', dayAr: 'إثنين', value: 2800, height: 48 },
  { dayFr: 'Mar', dayAr: 'ثلاثاء', value: 3200, height: 56 },
  { dayFr: 'Mer', dayAr: 'أربعاء', value: 2950, height: 52 },
  { dayFr: 'Jeu', dayAr: 'خميس', value: 3900, height: 68 },
  { dayFr: 'Ven', dayAr: 'جمعة', value: 5200, height: 92 },
  { dayFr: 'Sam', dayAr: 'سبت', value: 5600, height: 100 },
  { dayFr: 'Dim', dayAr: 'أحد', value: 4400, height: 78 },
];

const RISK_ITEMS = [
  { id: 1, name: 'Huile 1L', left: '0 pcs', days: 'Rupture' },
  { id: 2, name: 'Thé Vert', left: '0 pcs', days: 'Rupture' },
  { id: 3, name: 'Café Moulu', left: '4 pcs', days: '~2 jours' },
];

export default function Prediction({ onNavigate }) {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';
  const ArrowIcon = isRTL ? ArrowLeft : ArrowRight;

  return (
    <div className="prediction-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="prediction-header">
        <h2>{isRTL ? 'توقعات الأسبوع المقبل' : 'Prédiction Semaine Prochaine'}</h2>
        <p>{isRTL ? 'تحليل ذكي للمبيعات والمخزون' : 'Estimation IA des ventes & risques'}</p>
      </div>

      {/* Carte Estimation lendemain */}
      <div className="prediction-hero-card">
        <div className="prediction-hero-top">
          <span className="prediction-hero-label">
            <Sparkles size={15} />
            {isRTL ? 'المبيعات المتوقعة غداً' : 'Estimation des ventes de demain'}
          </span>
          <span className="prediction-badge">+14%</span>
        </div>
        <h3 className="prediction-amount">4 850 DH</h3>
        <p className="prediction-sub">
          {isRTL
            ? 'الجمعة والسبت هما أقوى أيام الأسبوع'
            : 'Vendredi et Samedi sont vos pics de vente prévus'}
        </p>
      </div>

      {/* Graphique Lundi - Dimanche */}
      <div className="prediction-card">
        <div className="prediction-card-title">
          <TrendingUp size={18} color="#0a4d3c" />
          <h4>{isRTL ? 'المبيعات المتوقعة (الأسبوع)' : 'Prévision hebdomadaire (DH)'}</h4>
        </div>

        <div className="bar-chart">
          {WEEKLY_DATA.map((item) => (
            <div key={item.dayFr} className="bar-col">
              <span className="bar-value">{(item.value / 1000).toFixed(1)}k</span>
              <div className="bar-track">
                <div
                  className={`bar-fill ${item.height >= 90 ? 'peak' : ''}`}
                  style={{ height: `${item.height}%` }}
                />
              </div>
              <span className="bar-label">{isRTL ? item.dayAr : item.dayFr}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Alerte Risque de rupture */}
      <div className="prediction-card">
        <div className="prediction-card-title">
          <AlertTriangle size={18} color="#b45309" />
          <h4>{isRTL ? 'خطر نفاذ المخزون' : 'Alerte risque de rupture'}</h4>
        </div>

        <div className="risk-list">
          {RISK_ITEMS.map((item) => (
            <div key={item.id} className="risk-row">
              <div>
                <strong>{item.name}</strong>
                <small>{item.left}</small>
              </div>
              <span className="risk-badge">{item.days}</span>
            </div>
          ))}
        </div>

        <button
          type="button"
          className="btn-prediction-action"
          onClick={() => onNavigate && onNavigate('stock')}
        >
          <span>{isRTL ? 'الذهاب إلى المخزون' : 'Réapprovisionner le stock'}</span>
          <ArrowIcon size={16} />
        </button>
      </div>
    </div>
  );
}