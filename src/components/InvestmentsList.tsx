import React, { useState } from 'react';
import { Zap, ArrowLeft, Crown } from 'lucide-react';
import { vipPackages, stakingPlans } from '../data/investments';

interface InvestmentsListProps {
  onBack?: () => void;
}

export const InvestmentsList: React.FC<InvestmentsListProps> = ({ onBack }) => {
  const [selectedFilter, setSelectedFilter] = useState('fixe1');
  const [activeTab, setActiveTab] = useState('vip');

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat('fr-FR').format(amount);
  };

  const filters = [
    { id: 'fixe1', label: 'Fixé 1', icon: '📊' },
    { id: 'fixe2', label: 'Fixé 2', icon: '📈' }

  ];

  // Données VIP avec les montants exacts de la capture
  const vipData = [
    {
      id: 1,
      title: 'Titres à revenu fixe 1',
      vipLevel: 'VIP0',
      minAmount: 3000,
      dailyEarnings: 150,
      totalEarnings: 70000,
      status: 'Illimitée'
    },
    {
      id: 2,
      title: 'Titres à revenu fixe 2',
      vipLevel: 'VIP1',
      minAmount: 75000,
      dailyEarnings: 5250,
      totalEarnings: 200000,
      status: 'Illimitée'
    },
    {
      id: 3,
      title: 'Titres à revenu fixe 3',
      vipLevel: 'VIP2',
      minAmount: 205000,
      dailyEarnings: 18450,
      totalEarnings: 500000,
      status: 'Illimitée'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 shadow-lg">
        <div className="flex items-center">
          {onBack && (
            <button 
              onClick={onBack} 
              className="mr-3 p-2 hover:bg-blue-500 rounded-full transition-all duration-300"
            >
              <ArrowLeft className="w-6 h-6" />
            </button>
          )}
          <h1 className="text-xl font-bold flex-1 text-center">Liste des Investissements</h1>
        </div>
      </div>

      <div className="flex min-h-screen">
        {/* Sidebar */}
        <div className="w-16 xxs:w-18 xs:w-20 bg-white shadow-sm border-r border-gray-200">
          <div className="py-2 xxs:py-3 xs:py-4">
            {filters.map((filter) => (
              <button
                key={filter.id}
                onClick={() => setSelectedFilter(filter.id)}
                className={`w-full p-2 xxs:p-3 mb-1 xxs:mb-2 flex flex-col items-center text-[10px] xxs:text-xs transition-all duration-300 ${
                  selectedFilter === filter.id
                    ? 'bg-blue-100 text-blue-600 border-r-2 border-blue-600'
                    : 'text-gray-500 hover:bg-gray-50'
                }`}
              >
                <span className="text-sm xxs:text-base xs:text-lg mb-1">{filter.icon}</span>
                <span className="font-medium leading-tight text-center">{filter.label}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 bg-gray-50">
          {selectedFilter !== 'activite' ? (
            <>
              {/* Tab Navigation */}
              <div className="bg-white border-b border-gray-200 px-4 pt-4">
                <div className="flex">
                  <button
                    onClick={() => setActiveTab('vip')}
                    className={`flex-1 py-3 font-medium transition-all duration-300 ${
                      activeTab === 'vip'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200 border-r border-gray-300'
                    }`}
                  >
                    VIP Packs
                  </button>
                  <button
                    onClick={() => setActiveTab('staking')}
                    className={`flex-1 py-3 font-medium transition-all duration-300 ${
                      activeTab === 'staking'
                        ? 'bg-blue-600 text-white'
                        : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                    }`}
                  >
                    Staking
                  </button>
                </div>
              </div>

              {/* Content */}
              <div className="p-4 space-y-4">
                {activeTab === 'vip' && vipData.map((vip, index) => (
                  <div key={vip.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="flex items-start space-x-4">
                      {/* Logo */}
                      <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-[8px] leading-tight text-center font-gothic">Alisher<br/>USMANOV</span>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-bold text-gray-900 text-lg">{vip.title}</h3>
                          <span className="bg-yellow-100 text-yellow-800 px-2 py-1 rounded text-xs font-bold flex items-center">
                            <Crown className="w-3 h-3 mr-1" />
                            <span className="font-gothic-italic">{vip.vipLevel}</span>
                          </span>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="space-y-1">
                            <p className="text-sm text-gray-600">Revenu</p>
                            <p className="text-sm text-gray-600">Revenus Quotidiens</p>
                            <p className="text-sm text-gray-600">Revenu Total</p>
                          </div>
                          <div className="space-y-1 text-right">
                            <p className="text-sm text-blue-600 font-medium">{vip.status}</p>
                            <p className="text-sm text-blue-600 font-bold">FCFA {formatAmount(vip.dailyEarnings)}</p>
                            <p className="text-sm text-blue-600 font-bold">FCFA {formatAmount(vip.totalEarnings)}</p>
                          </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="flex items-center justify-between">
                          <div className="text-blue-600 font-bold text-xl">
                            FCFA {formatAmount(vip.minAmount)}
                          </div>
                          <button className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition-all duration-300 transform hover:scale-105 flex items-center">
                            <Zap className="w-4 h-4 mr-1" />
                            Investir
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {activeTab === 'staking' && stakingPlans.map((plan, index) => (
                  <div key={plan.id} className="bg-white rounded-lg shadow-sm border border-gray-200 p-4 animate-fadeInUp" style={{ animationDelay: `${index * 100}ms` }}>
                    <div className="flex items-start space-x-4">
                      {/* Logo */}
                      <div className="w-12 h-12 bg-cyan-400 rounded-lg flex items-center justify-center flex-shrink-0">
                        <span className="text-white font-bold text-[8px] leading-tight text-center font-gothic">Alisher<br/>USMANOV</span>
                      </div>

                      {/* Content */}
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-3">
                          <h3 className="font-bold text-gray-900 text-lg">{plan.name}</h3>
                          <span className="bg-green-100 text-green-800 px-2 py-1 rounded text-xs font-bold">
                            {plan.duration_days}J
                          </span>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 gap-4 mb-4">
                          <div className="space-y-1">
                            <p className="text-sm text-gray-600">Revenu</p>
                            <p className="text-sm text-gray-600">Revenus Quotidiens</p>
                            <p className="text-sm text-gray-600">Revenu Total</p>
                          </div>
                          <div className="space-y-1 text-right">
                            <p className="text-sm text-blue-600 font-medium">{plan.duration_days} Jours</p>
                            <p className="text-sm text-blue-600 font-bold">FCFA {formatAmount(Math.round(plan.min_amount * plan.daily_rate / 100))}</p>
                            <p className="text-sm text-blue-600 font-bold">FCFA {formatAmount(Math.round(plan.min_amount * plan.daily_rate * plan.duration_days / 100))}</p>
                          </div>
                        </div>

                        {/* Bottom Section */}
                        <div className="flex items-center justify-between">
                          <div className="text-blue-600 font-bold text-xl">
                            FCFA {formatAmount(plan.min_amount)}
                          </div>
                          <button className="bg-green-600 text-white px-6 py-2 rounded-full font-bold hover:bg-green-700 transition-all duration-300 transform hover:scale-105 flex items-center">
                            <Zap className="w-4 h-4 mr-1" />
                            Staker
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </>
          ) : (
            /* Page Activité */
            <div className="p-4">
              <div className="text-center py-12">
                <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-3xl">📊</span>
                </div>
                <h3 className="text-lg font-bold text-gray-600 mb-2">Aucune activité</h3>
                <p className="text-gray-500">Vos investissements apparaîtront ici</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};