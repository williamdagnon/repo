import React, { useState } from 'react';
import { PhoneInput } from './PhoneInput';
import { OTPInput } from './OTPInput';
import { supportedCountries } from '../data/investments';

interface RegisterFormProps {
  onRegister: (phone: string, password: string, name: string, inviteCode: string, otp: string, country: string) => void;
  onSwitchToLogin: () => void;
}

export const RegisterForm: React.FC<RegisterFormProps> = ({ onRegister, onSwitchToLogin }) => {
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [selectedCountry, setSelectedCountry] = useState('BJ');
  const [showOTP, setShowOTP] = useState(false);
  const [showCaptcha, setShowCaptcha] = useState(false);
  const [captchaVerified, setCaptchaVerified] = useState(false);
  
  // Code d'invitation générique automatique
  const [inviteCode] = useState(() => {
    return Math.random().toString(36).substring(2, 8).toUpperCase();
  });

  const handleRegister = () => {
    if (!captchaVerified) {
      setShowCaptcha(true);
      return;
    }
    setShowOTP(true);
  };

  const handleOTPComplete = (otp: string) => {
    onRegister(phone, password, name, inviteCode, otp, selectedCountry);
  };

  const handleResendOTP = () => {
    console.log('Resending OTP...');
  };

  const handleCaptchaVerify = () => {
    // Simulation automatique du captcha
    setTimeout(() => {
      setCaptchaVerified(true);
      setShowCaptcha(false);
      setShowOTP(true);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div className="bg-yellow-100 border-l-4 border-yellow-500 p-4 mb-4">
        <p className="text-sm text-yellow-700">
          Vous devez vous assurer que votre numéro de téléphone est correct. Pour retirer
          funds, you need to collect an OTP verification code on your phone
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 className="text-center text-2xl font-bold text-gray-900 mb-2">
          Bienvenue à nous rejoindre
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Inscrivez-vous à votre compte
        </p>
      </div>

      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="bg-white py-8 px-4 shadow sm:rounded-lg sm:px-10">
          <div className="space-y-6">
            <PhoneInput
              value={phone}
              onChange={setPhone}
              selectedCountry={selectedCountry}
              onCountryChange={setSelectedCountry}
              placeholder="Veuillez entrer votre numéro de téléphone"
            />

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Mot de Passe de Connexion
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mot de Passe de Connexion"
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Pseudo
              </label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="EEEE"
                className="w-full px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Code d'Invitation
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={inviteCode}
                  readOnly
                  className="w-full px-3 py-2 bg-gray-50 border rounded-lg text-gray-600 font-mono"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <span className="text-xs text-green-600 bg-green-100 px-2 py-1 rounded">Auto</span>
                </div>
              </div>
              <p className="text-xs text-gray-500 mt-1">Code généré automatiquement</p>
            </div>

            {/* Code de Vérification - Toujours visible */}
            <OTPInput
              onComplete={handleOTPComplete}
              onResend={handleResendOTP}
            />

            {/* Captcha Modal */}
            {showCaptcha && (
              <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
                <div className="bg-white rounded-lg p-6 w-full max-w-sm animate-slideUp">
                  <div className="text-center">
                    <h3 className="font-bold text-gray-900 mb-4">Vérification de Sécurité</h3>
                    <div className="bg-gray-100 rounded-lg p-8 mb-4">
                      <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                      <p className="text-sm text-gray-600">Vérification automatique en cours...</p>
                    </div>
                    <button
                      onClick={handleCaptchaVerify}
                      className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium"
                    >
                      Vérifier
                    </button>
                  </div>
                </div>
              </div>
            )}


            <button
              onClick={handleRegister}
              className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 transition-colors"
            >
              S'inscrire Maintenant
            </button>

            <div className="text-center">
              <span className="text-gray-600 text-sm">
                Vous avez déjà un compte ?{' '}
              </span>
              <button
                onClick={onSwitchToLogin}
                className="text-blue-600 font-medium text-sm hover:underline"
              >
                Se Connecter
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};