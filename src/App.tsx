import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { OwnerDashboard } from './components/owner/OwnerDashboard';
import { VeterinarianPanel } from './components/vet/VeterinarianPanel';
import { ShelterPanel } from './components/shelter/ShelterPanel';
import { ThirdPartyView } from './components/thirdparty/ThirdPartyView';
import { HowItWorksModal } from './components/pitch/HowItWorksModal';
import { WalletModal } from './components/modals/WalletModal';
import { ToastContainer } from './components/common/Toast';
import { OnChainPanel } from './components/onchain/OnChainPanel';

const MainContent: React.FC = () => {
  const { currentRole } = useApp();

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 pb-24 min-h-[calc(100vh-8rem)]">
      <OnChainPanel />
      {currentRole === 'owner' && <OwnerDashboard />}
      {currentRole === 'veterinarian' && <VeterinarianPanel />}
      {currentRole === 'shelter' && <ShelterPanel />}
      {currentRole === 'third_party' && <ThirdPartyView />}
    </main>
  );
};

export default function App() {
  return (
    <AppProvider>
      <div className="min-h-screen bg-[#0b0f19] text-slate-100 flex flex-col font-sans selection:bg-[#E84142]/30 selection:text-white">
        <Navbar />
        <MainContent />
        <Footer />
        <HowItWorksModal />
        <WalletModal />
        <ToastContainer />
      </div>
    </AppProvider>
  );
}
