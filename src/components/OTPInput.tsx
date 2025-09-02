import React, { useState } from 'react';
import { Shield, CheckCircle, Send } from 'lucide-react';

interface OTPInputProps {
  onComplete: (otp: string) => void;
  onResend: () => void;
}

export const OTPInput: React.FC<OTPInputProps> = ({ onComplete, onResend }) => {
  const [otp, setOTP] = useState('');
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [timer, setTimer] = useState(0);

  const handleSendCode = async () => {
    setIsLoading(true);
    setShowSuccessMessage(false);
    
    // Simulation d'envoi du code
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Générer un code à 6 chiffres automatiquement
    const generatedCode = Math.floor(100000 + Math.random() * 900000).toString();
    setOTP(generatedCode);
    
    setIsCodeSent(true);
    setShowSuccessMessage(true);
    setIsLoading(false);
    
    // Démarrer le timer de 110 secondes
    setTimer(110);
    const countdown = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          clearInterval(countdown);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    
    // Masquer le message de succès après 3 secondes
    setTimeout(() => setShowSuccessMessage(false), 3000);
    
    onResend();
  };

  const handleResendCode = () => {
    if (timer === 0) {
      handleSendCode();
    }
  };

  return (
    <div className="space-y-4">
      <label className="block text-sm font-medium text-gray-700">
        Code de Vérification (OTP)
      </label>
      
      <div className="flex space-x-2">
        <input
          type="text"
          value={otp}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '');
            setOTP(value);
            if (value.length === 6) {
              onComplete(value);
            }
          }}
          placeholder="Code de Vérification"
          maxLength={6}
          className="flex-1 px-3 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          readOnly={isCodeSent}
        />
        
        <button
          type="button"
          onClick={handleSendCode}
          disabled={isLoading || (timer > 0)}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed flex items-center space-x-2 min-w-[100px] justify-center"
        >
          {isLoading ? (
            <>
              <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              <span className="text-sm">...</span>
            </>
          ) : timer > 0 ? (
            <span className="text-sm font-mono">{timer}s</span>
          ) : (
            <>
              <Send className="w-4 h-4" />
              <span className="text-sm">Envoyer</span>
            </>
          )}
        </button>
      </div>
      
      {/* Message de succès */}
      {showSuccessMessage && (
        <div className="flex items-center space-x-2 text-green-600 bg-green-50 p-3 rounded-lg animate-fadeInUp">
          <CheckCircle className="w-5 h-5" />
          <span className="text-sm font-medium">Code envoyé avec succès !</span>
        </div>
      )}
      
      {/* Bouton de renvoi si nécessaire */}
      {isCodeSent && (
        <button
          type="button"
          onClick={handleResendCode}
          disabled={timer > 0}
          className="text-blue-600 text-sm hover:underline disabled:opacity-50 disabled:cursor-not-allowed"
        >
          {timer > 0 ? (
            <span>Renvoyer dans {timer}s</span>
          ) : (
            <span>Renvoyer le code</span>
          )}
        </button>
      )}
      
      {/* Icône de vérification si code rempli */}
      {otp.length === 6 && (
        <div className="flex items-center space-x-2 text-green-600">
          <Shield className="w-4 h-4" />
          <span className="text-sm">Code vérifié</span>
        </div>
        )}
    </div>
  );
};