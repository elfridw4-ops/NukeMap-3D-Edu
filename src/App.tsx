import React, { Suspense, lazy, useEffect } from 'react';
import { LandingPage } from './components/LandingPage';
import { PWAController } from './components/PWAController';
import { usePersistedState } from './lib/hooks';
import { soundEngine } from './lib/soundEngine';

const SimulatorWorkspace = lazy(() => import('./components/SimulatorWorkspace'));

export default function App() {
  const [currentTab, setCurrentTab] = usePersistedState<'landing' | 'simulator'>('currentTab', 'landing');

  // Permet d'accéder directement au simulateur via ?autostart=1 sans passer par le portail
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('autostart') === '1') {
        setCurrentTab('simulator');
      }
    }
  }, [setCurrentTab]);

  return (
    <>
      {currentTab === 'landing' ? (
        <LandingPage
          onLaunchSimulator={() => {
            soundEngine.playUiClick();
            setCurrentTab('simulator');
          }}
        />
      ) : (
        <Suspense
          fallback={
            <div className="h-screen w-screen bg-zinc-950 text-zinc-200 flex flex-col items-center justify-center gap-3 font-mono text-xs">
              <div className="w-8 h-8 rounded-full border-2 border-red-500 border-t-transparent animate-spin" />
              <span>Chargement du simulateur 3D…</span>
            </div>
          }
        >
          <SimulatorWorkspace onReturnToPortal={() => setCurrentTab('landing')} />
        </Suspense>
      )}
      <PWAController />
    </>
  );
}
