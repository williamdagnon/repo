import React from 'react';
import { Settings, Gem, BadgeAlert, Users, RotateCcw, ArrowLeft, ChevronRight, CircleDollarSign, CreditCard, ListOrdered, Send} from 'lucide-react';
import { AnimatedCard } from './AnimatedCard';
import { GradientButton } from './GradientButton';

interface AccountPageProps {
  user: any;
  onLogout: () => void;
  onNavigate: (page: string) => void;
  onBack?: () => void;
}

export const AccountPage: React.FC<AccountPageProps> = ({ user, onLogout, onNavigate, onBack }) => {
  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Header */}
      <div className="bg-white p-4 flex items-center justify-between shadow-sm">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 bg-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-[8px] leading-tight text-center font-gothic">Alisher<br/>USMANOV</span>
          </div>
          <div>
            <p className="font-medium text-gray-900">CVH</p>
            <p className="text-sm text-gray-500">016****879</p>
          </div>
        </div>
        <div className="flex items-center space-x-2">
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <Settings className="w-5 h-5 text-gray-600" />
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full">
            <RotateCcw className="w-5 h-5 text-gray-600" />
          </button>
        </div>
      </div>

      {/* VIP Status */}
      <div className="px-4 mt-4">
        <AnimatedCard className="bg-gradient-to-r from-blue-600 to-purple-600 p-6 text-white relative overflow-hidden" hoverEffect="glow">
          {/* Animated background particles */}
          <div className="absolute top-0 left-0 w-full h-full overflow-hidden">
            <div className="absolute top-2 left-4 w-2 h-2 bg-white bg-opacity-30 rounded-full animate-ping"></div>
            <div className="absolute top-8 right-8 w-3 h-3 bg-yellow-300 bg-opacity-50 rounded-full animate-pulse delay-500"></div>
            <div className="absolute bottom-4 left-8 w-1 h-1 bg-white bg-opacity-40 rounded-full animate-bounce delay-700"></div>
          </div>
          
          <div className="flex items-center justify-between mb-4">
            <div>
              <div className="flex items-center space-x-2 mb-2">
                <span className="bg-yellow-400 text-yellow-900 px-2 py-1 rounded text-xs font-bold animate-wiggle">👑NIVEAU VIP</span>
                <span className="bg-white bg-opacity-20 px-2 py-1 rounded text-xs animate-pulse">VIP 0</span>
              </div>
            </div>
            <div className="w-12 h-12 bg-yellow-400 rounded-full flex items-center justify-center animate-heartbeat shadow-lg">
              <span className="text-yellow-900 font-gothic-italic text-lg">V0</span>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="relative cursor-pointer" onClick={() => onNavigate('vip')}>
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium">NIVEAU VIP</span>
              <span className="text-sm font-medium bg-gray-200 text-gray-800 px-2 py-1 rounded">VIP 0</span>
            </div>
            <div className="w-full bg-white bg-opacity-30 rounded-full h-2 mb-2 hover:bg-opacity-40 transition-all duration-300">
              <div className="bg-white h-2 rounded-full" style={{ width: '0%' }}></div>
            </div>
            <p className="text-sm opacity-90">Progression actuelle 0 / 2000.00</p>
          </div>
        </AnimatedCard>
      </div>

      {/* Quick Actions */}
      <div className="px-4 mt-4">
        <div className="grid grid-cols-2 gap-4">
          <button 
            onClick={() => onNavigate('recharge')}
            className="bg-white rounded-lg p-4 shadow-sm flex items-center space-x-3 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-fadeInLeft"
          >
            <div className="w-8 h-8 bg-orange-100 rounded flex items-center justify-center">
              <span className="text-orange-600"><CreditCard /></span>
            </div>
            <span className="font-medium text-gray-800">Recharge</span>
            <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
          </button>
          
          <button 
            onClick={() => onNavigate('withdraw')}
            className="bg-white rounded-lg p-4 shadow-sm flex items-center space-x-3 hover:bg-gray-50 transition-all duration-300 transform hover:scale-105 hover:shadow-lg animate-fadeInRight"
          >
            <div className="w-8 h-8 bg-blue-100 rounded flex items-center justify-center">
              <span className="text-blue-600"><CircleDollarSign/></span>
            </div>
            <span className="font-medium text-gray-800">Retrait</span>
            <ChevronRight className="w-4 h-4 text-gray-400 ml-auto" />
          </button>
        </div>
      </div>

      {/* Menu Grid */}
      <div className="px-4 mt-6">
        <div className="grid grid-cols-4 gap-4 mb-6 animate-fadeInUp delay-300">
          <button 
            onClick={() => onNavigate('product-progress')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-blue-600"><ListOrdered/></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-blue-600 transition-colors duration-300">Mes Produits</span>
          </button>
          
          <button 
            onClick={() => onNavigate('balance-details')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-purple-600"><CircleDollarSign /></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-purple-600 transition-colors duration-300">Mon Solde</span>
          </button>
          
          <button 
            onClick={() => onNavigate('team')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-green-600"><Users/></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-green-600 transition-colors duration-300">Mon Équipe</span>
          </button>
          
          <button 
            onClick={() => onNavigate('bankcard')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-yellow-600"><CreditCard /></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-yellow-600 transition-colors duration-300">Carte Bancaire</span>
          </button>
        </div>
      </div>

      {/* Revenue Section */}
      <div className="px-4">
        <AnimatedCard className="p-4 mb-4" hoverEffect="glow" delay={300}>
          <div className="flex items-center justify-between mb-4">
              
            <button className="text-blue-600 text-sm flex items-center">
              Détails des Revenus &gt;
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <p className="text-sm text-gray-600 mb-1">Solde de Recharge</p>
              <p className="text-xl font-bold text-blue-600 animate-pulse">FCFA0.00</p>
            </div>
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <p className="text-sm text-gray-600 mb-1">Solde de Retrait</p>
              <p className="text-xl font-bold text-blue-600 animate-pulse delay-200">FCFA0.00</p>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-4">
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <p className="text-sm text-gray-600 mb-1">Revenu Produit</p>
              <p className="text-lg font-bold text-blue-600 animate-pulse delay-300">FCFA0.00</p>
            </div>
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <p className="text-sm text-gray-600 mb-1">Commission</p>
              <p className="text-lg font-bold text-blue-600 animate-pulse delay-400">FCFA0.00</p>
            </div>
            <div className="text-center transform hover:scale-105 transition-all duration-300">
              <p className="text-sm text-gray-600 mb-1">Nombre de Commandes</p>
              <p className="text-lg font-bold text-blue-600 animate-pulse delay-500">0</p>
            </div>
          </div>
        </AnimatedCard>
      </div>

      {/* Services Section */}
      <div className="px-4">
        <h3 className="font-semibold text-gray-900 mb-4">Plus de services</h3>
        
        <div className="grid grid-cols-4 gap-4 mb-6 animate-fadeInUp delay-400">
          <button 
            onClick={() => onNavigate('vip')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-purple-600"><Gem/></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-purple-600 transition-colors duration-300">VIP</span>
          </button>
          
          <button 
            onClick={() => onNavigate('help')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-blue-600"><BadgeAlert/></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-blue-600 transition-colors duration-300">Centre d'Aide</span>
          </button>
          
          <button 
            onClick={() => onNavigate('about')}
            className="flex flex-col items-center group"
          
            onClick={() => onNavigate('about')}>
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-green-600">📄</span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-green-600 transition-colors duration-300">À Propos de Nous</span>
          </button>
          
          <button 
            onClick={() => onNavigate('telegram')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-cyan-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-cyan-600"><Send/></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-cyan-600 transition-colors duration-300">Telegram</span>
          </button>
        </div>

        <div className="flex justify-center mb-6 animate-fadeInUp delay-500">
          <button 
            onClick={() => onNavigate('settings')}
            className="flex flex-col items-center group"
          >
            <div className="w-12 h-12 bg-gray-100 rounded-lg flex items-center justify-center mb-2 group-hover:scale-110 transition-all duration-300 group-hover:shadow-lg">
              <span className="text-gray-600"><Settings/></span>
            </div>
            <span className="text-xs text-gray-600 text-center group-hover:text-gray-800 transition-colors duration-300">Paramètres</span>
          </button>
        </div>
      </div>

      {/* Logout Button */}
      <div className="px-4">
        <button
          onClick={onLogout}
          className="w-full text-blue-600 font-medium py-3 hover:bg-blue-50 rounded-lg transition-all duration-300 flex items-center justify-center transform hover:scale-105 animate-fadeInUp delay-600"
        >
          🔓 Déconnexion
        </button>
      </div>
    </div>
  );
};