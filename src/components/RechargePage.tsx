import React, { useState } from 'react';
import { ArrowLeft } from 'lucide-react';
import { PaymentPage } from './PaymentPage';
import { paymentMethods, platformSettings } from '../data/investments';

interface RechargePageProps {
  user: any;
  onBack: () => void;
}

export const RechargePage: React.FC<RechargePageProps> = ({ user, onBack }) => {
  const [amount, setAmount] = useState('');
  const [selectedMethod, setSelectedMethod] = useState('togo');
  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [showPaymentPage, setShowPaymentPage] = useState(false);
  const [showValidationError, setShowValidationError] = useState(false);

  const quickAmounts = [
    3000, 5000, 10000, 15000,
    20000, 30000, 50000, 75000,
    100000, 200000, 500000, 1000000
  ];

  const availablePaymentMethods = [
    { id: 'moov', name: 'Moov Money' },
    { id: 'mtn', name: 'MTN Mobile Money' },
    { id: 'orange', name: 'Orange Money' },
    { id: 'wave', name: 'Wave' },
    { id: 'celtis', name: 'Celtis (Bénin uniquement)' },
    { id: 'usdt', name: 'USDT (Crypto)' },
  ];

  const handleRecharge = () => {
    if (!amount || parseFloat(amount) < platformSettings.min_deposit) {
      setShowValidationError(true);
      return;
    }
    
    if (selectedMethod === 'usdt') {
      setShowPaymentPage(true);
    } else {
      setShowPaymentModal(true);
    }
  };

  const handlePaymentComplete = () => {
    setShowPaymentPage(false);
    onBack();
  };

  if (showPaymentPage) {
    return (
      <PaymentPage
        amount={amount}
        paymentMethod={selectedMethod}
        onBack={() => setShowPaymentPage(false)}
        onComplete={handlePaymentComplete}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4">
        <div className="flex items-center">
          <button onClick={onBack} className="mr-3">
            <ArrowLeft className="w-6 h-6" />
          </button>
          <h1 className="text-xl font-bold flex-1 text-center">recharger</h1>
        </div>
        
        <div className="mt-4">
          <p className="text-sm opacity-90">Solde</p>
          <p className="text-2xl font-bold">FCFA{user?.balance_deposit?.toLocaleString() || '0'}</p>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Amount Input */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-3">Montant du rechargement</h3>
          <input
            type="text"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            placeholder={`Minimum FCFA ${platformSettings.min_deposit.toLocaleString()}`}
            className="w-full px-3 py-3 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          />
        </div>

        {/* Quick Amounts */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Montants rapides</h3>
          <div className="grid grid-cols-4 gap-3">
            {quickAmounts.map((quickAmount) => (
              <button
                key={quickAmount}
                onClick={() => setAmount(quickAmount.toString())}
                className="w-16 h-16 border-2 border-blue-200 rounded-full flex items-center justify-center text-blue-600 font-medium text-sm hover:bg-blue-50 hover:border-blue-400 transition-all duration-300 transform hover:scale-110 hover:shadow-lg"
              >
                {quickAmount}
              </button>
            ))}
          </div>
          
          <div className="flex justify-end mt-4">
            <button className="bg-blue-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
              Historique &gt;
            </button>
          </div>
        </div>

        {/* Payment Methods */}
        <div className="bg-white rounded-lg p-4 shadow-sm">
          <h3 className="font-semibold text-gray-900 mb-4">Canal de rechargement</h3>
          <div className="space-y-3">
            {availablePaymentMethods.map((method) => (
              <label key={method.id} className="flex items-center space-x-3 cursor-pointer p-3 border border-gray-200 rounded-lg hover:bg-gray-50">
                <input
                  type="radio"
                  name="paymentMethod"
                  value={method.id}
                  checked={selectedMethod === method.id}
                  onChange={(e) => setSelectedMethod(e.target.value)}
                  className="w-5 h-5 text-blue-600"
                />
                <span className="text-gray-700 text-sm flex-1">{method.name}</span>
              </label>
            ))}
          </div>

          {/* Explanations */}
          <div className="mt-6 pt-4 border-t border-gray-100">
            <h4 className="text-blue-600 font-medium mb-3">Explications</h4>
            <div className="space-y-3 text-xs text-gray-600">
              <p>1. <strong>Montant minimum :</strong> FCFA {platformSettings.min_deposit.toLocaleString()}</p>
              <p>2. <strong>USDT :</strong> 1 USDT = {platformSettings.usdt_exchange_rate} FCFA (minimum {platformSettings.min_usdt_deposit} USDT)</p>
              <p>3. <strong>Délai de traitement :</strong> Les dépôts sont traités dans les 5 minutes</p>
              <p>4. <strong>Support :</strong> Contactez le service client si votre dépôt n'est pas crédité après 5 minutes</p>
            </div>
          </div>
        </div>

        {/* Recharge Button */}
        <button
          onClick={handleRecharge}
          className="w-full bg-blue-600 text-white py-4 rounded-lg font-bold text-lg hover:bg-blue-700 transition-colors"
        >
          Recharger maintenant
        </button>
      </div>

      {/* Validation Error */}
      {showValidationError && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn backdrop-blur-sm">
          <div className="bg-white rounded-xl p-6 w-full max-w-sm text-center animate-slideUp shadow-2xl border border-orange-200">
            <div className="relative mb-4">
              <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto animate-bounce shadow-lg">
                <span className="text-2xl animate-pulse">😞</span>
              </div>
              {/* Floating notification */}
              <div className="absolute -top-2 -right-2 w-6 h-6 bg-red-500 rounded-full flex items-center justify-center animate-ping">
                <span className="text-white text-xs">!</span>
              </div>
            </div>
            <h3 className="font-bold text-gray-900 mb-2 text-lg">Montant du rechargement</h3>
            <p className="text-gray-600 text-sm mb-6">
              Le montant minimum est de FCFA {platformSettings.min_deposit.toLocaleString()}
            </p>
            <button
              onClick={() => setShowValidationError(false)}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-medium hover:bg-blue-700 transition-all duration-300 transform hover:scale-105"
            >
              OK
            </button>
          </div>
        </div>
      )}

      {/* Payment Confirmation Modal */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <div className="text-center mb-4">
              <button className="border border-gray-300 px-3 py-1 rounded text-sm mb-4">
                EN FRANÇAIS ⇄
              </button>
            </div>
            
            <h3 className="font-bold text-gray-900 mb-4 text-center">
              Please fill in the correct payment e-wallet number to confirm your payment.
            </h3>
            <p className="text-sm text-gray-600 mb-6 text-center">
              If you ask someone else to pay on your behalf, please confirm that the payment e-wallet number is correct.
            </p>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Opérateur
                </label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option>Sélectionner l'opérateur</option>
                  <option>Orange Money</option>
                  <option>MTN Mobile Money</option>
                  <option>Moov Money</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  E-wallet number
                </label>
                <input
                  type="text"
                  placeholder="Entrez votre numéro"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                />
                <p className="text-xs text-red-500 mt-1">
                  The number must the same as the payment number.
                </p>
              </div>
            </div>

            <div className="flex space-x-3 mt-6">
              <button
                onClick={() => setShowPaymentModal(false)}
                className="flex-1 bg-gray-200 text-gray-800 py-3 rounded-lg font-medium"
              >
                Annuler
              </button>
              <button 
                onClick={() => {
                  setShowPaymentModal(false);
                  if (selectedMethod === 'usdtpay') {
                    setShowPaymentPage(true);
                  }
                }}
                className="flex-1 bg-blue-600 text-white py-3 rounded-lg font-medium"
              >
                CONFIRMED THEN SUBMIT
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};