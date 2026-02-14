'use client';

import { useState } from 'react';
import { ValidationPage } from '../components/ValidationPage';
import { BonusCampaignPage } from '../components/BonusCampaignPage';
import { RedeemPage } from '../components/RedeemPage';
import { TaxPaymentPage } from '../components/TaxPaymentPage';

type View = 'validation' | 'mission' | 'redeem' | 'tax';

export default function Home() {
  const [currentView, setCurrentView] = useState<View>('validation');
  const [pixData, setPixData] = useState({ key: '', type: '' });

  const handleRedeemSubmit = (key: string, type: string) => {
    setPixData({ key, type });
    setCurrentView('tax');
  };

  const renderContent = () => {
    switch (currentView) {
      case 'tax':
        return <TaxPaymentPage pixKey={pixData.key} pixType={pixData.type} />;

      case 'redeem':
        return <RedeemPage onSubmit={handleRedeemSubmit} />;

      case 'mission':
        return <BonusCampaignPage onRedeem={() => setCurrentView('redeem')} />;

      case 'validation':
      default:
        return (
          <ValidationPage onComplete={() => setCurrentView('mission')} />
        );
    }
  };

  return (
    <div className="min-h-screen overflow-x-hidden">
      {renderContent()}
    </div>
  );
}
