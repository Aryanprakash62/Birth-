import React, { useState } from 'react';
import { Step, SurpriseSettings } from './types';
import { BackgroundEffects } from './components/BackgroundEffects';
import { MusicPlayer } from './components/MusicPlayer';
import { LoadingScreen } from './components/LoadingScreen';
import { IntroScreen } from './components/IntroScreen';
import { MemoryPages } from './components/MemoryPages';
import { BalloonActivity } from './components/BalloonActivity';
import { FinalSurprise } from './components/FinalSurprise';
import { PersonalizeModal } from './components/PersonalizeModal';

export default function App() {
  const [step, setStep] = useState<Step>('loading');
  const [isPersonalizeOpen, setIsPersonalizeOpen] = useState(false);
  const [settings, setSettings] = useState<SurpriseSettings>({
    recipientName: 'Sonali',
    senderName: '',
    customMessages: [],
    autoPlayMusic: true,
  });

  const handleLoadingComplete = () => {
    setStep('intro');
  };

  const handleIntroContinue = () => {
    setStep('memories');
  };

  const handleMemoriesComplete = () => {
    setStep('balloons');
  };

  const handleBalloonsComplete = () => {
    setStep('final');
  };

  const handleReplay = () => {
    setStep('intro');
  };

  return (
    <div className="min-h-screen w-full bg-slate-950 text-slate-100 font-sans relative overflow-x-hidden selection:bg-pink-500 selection:text-white">
      {/* Background Floating Canvas Particle System */}
      <BackgroundEffects />

      {/* Music Player Control */}
      <MusicPlayer />

      {/* Render Steps */}
      {step === 'loading' && (
        <LoadingScreen onComplete={handleLoadingComplete} />
      )}

      {step === 'intro' && (
        <IntroScreen
          onContinue={handleIntroContinue}
          recipientName={settings.recipientName}
        />
      )}

      {step === 'memories' && (
        <MemoryPages
          onComplete={handleMemoriesComplete}
          recipientName={settings.recipientName}
          customMessages={settings.customMessages}
        />
      )}

      {step === 'balloons' && (
        <BalloonActivity onComplete={handleBalloonsComplete} />
      )}

      {step === 'final' && (
        <FinalSurprise
          onReplay={handleReplay}
          onOpenPersonalize={() => setIsPersonalizeOpen(true)}
          recipientName={settings.recipientName}
          senderName={settings.senderName}
        />
      )}

      {/* Personalization Modal */}
      <PersonalizeModal
        isOpen={isPersonalizeOpen}
        onClose={() => setIsPersonalizeOpen(false)}
        settings={settings}
        onSave={(newSettings) => setSettings(newSettings)}
      />
    </div>
  );
}

