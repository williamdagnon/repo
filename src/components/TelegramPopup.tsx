import React, { useEffect, useState } from 'react';
import { X, Send } from 'lucide-react';

interface TelegramPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TelegramPopup: React.FC<TelegramPopupProps> = ({ isOpen, onClose }) => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => setIsVisible(true), 100);
    } else {
      setIsVisible(false);
    }
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className={`bg-white rounded-2xl w-full max-w-sm relative shadow-2xl transform transition-all duration-300 ${
        isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
      }`}>
        
        {/* Header avec icône Telegram */}
        <div className="relative bg-blue-500 rounded-t-2xl p-8 text-center">
          {/* Icône Telegram centrée */}
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto shadow-lg">
            <Send className="w-8 h-8 text-white transform rotate-45" />
          </div>
        </div>

        {/* Contenu principal */}
        <div className="px-6 py-6 text-center">
          <h3 className="font-bold text-gray-900 text-lg mb-4">
            Diffusion d'Informations<br />Officielles
          </h3>
          
          <p className="text-gray-600 text-sm leading-relaxed mb-6">
            Suivez notre canal officiel Telegram pour obtenir les dernières nouvelles et informations sur les avantages.
          </p>
          
          {/* Bouton d'action principal */}
          <button
            onClick={onClose}
            className="w-full bg-blue-500 text-white py-3 rounded-xl font-medium text-base hover:bg-blue-600 transition-colors duration-200 mb-4"
          >
            Suivre Maintenant
          </button>
        </div>

        {/* Bouton de fermeture en bas à droite, en dehors du popup */}
        <button
          onClick={onClose}
          className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 w-10 h-10 bg-gray-600 bg-opacity-80 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-200"
        >
          <X className="w-5 h-5 text-white" />
        </button>
      </div>
    </div>
  );
};