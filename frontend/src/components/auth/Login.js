import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import './auth.css';

export default function Login({ onLogin, onSwitchToRegister }) {
  const { i18n } = useTranslation();
  const isRTL = i18n.language === 'ar';

  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onLogin();
  };

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng);
  };

  return (
    <div className="login-page" dir={isRTL ? 'rtl' : 'ltr'}>
      <div className="login-top-bar">
        <div className="lang-switcher">
          <button
            type="button"
            className={i18n.language === 'fr' ? 'lang-btn active' : 'lang-btn'}
            onClick={() => changeLanguage('fr')}
          >
            FR
          </button>
          <button
            type="button"
            className={i18n.language === 'ar' ? 'lang-btn active' : 'lang-btn'}
            onClick={() => changeLanguage('ar')}
          >
            العربية
          </button>
        </div>
      </div>

      <div className="login-header">
        <div className="login-logo">
          <svg
            width="42"
            height="42"
            viewBox="0 0 48 48"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <rect width="48" height="48" rx="14" fill="#0a4d3c" />
            <path
              d="M14 24.5L21 31.5L34 17.5"
              stroke="#ffffff"
              strokeWidth="4.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h2>OptimStock</h2>
        <p>{isRTL ? 'مرحباً بيك من جديد' : 'Connecte-toi à ton magasin'}</p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>{isRTL ? 'رقم الهاتف' : 'Téléphone'}</label>
          <input
            type="tel"
            placeholder="+212 6 00 00 00 00"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            required
          />
        </div>

        <div className="form-group">
          <label>{isRTL ? 'كلمة المرور' : 'Mot de passe'}</label>
          <input
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </div>

        <button type="submit" className="btn-login-submit">
          {isRTL ? 'تسجيل الدخول' : 'Se connecter'}
        </button>
      </form>

      <div className="login-footer">
        <p>
          {isRTL ? 'مازال ما عندكش حساب؟' : 'Pas encore de compte ?'}{' '}
          <button
            type="button"
            className="link-register"
            onClick={onSwitchToRegister}
          >
            {isRTL ? 'صايب محل جديد' : 'Créer un magasin'}
          </button>
        </p>
      </div>
    </div>
  );
}