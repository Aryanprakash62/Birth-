import React, { useState } from 'react';
import { X, Sparkles, Heart, Check } from 'lucide-react';
import { motion } from 'motion/react';
import { SurpriseSettings } from '../types';

interface PersonalizeModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: SurpriseSettings;
  onSave: (newSettings: SurpriseSettings) => void;
}

export const PersonalizeModal: React.FC<PersonalizeModalProps> = ({
  isOpen,
  onClose,
  settings,
  onSave,
}) => {
  const [recipient, setRecipient] = useState(settings.recipientName);
  const [sender, setSender] = useState(settings.senderName);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      ...settings,
      recipientName: recipient.trim(),
      senderName: sender.trim(),
    });
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="glass-card p-6 sm:p-8 rounded-3xl max-w-md w-full border border-pink-300/40 shadow-2xl relative z-10"
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/10"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-5 h-5 text-amber-300" />
          <h2 className="text-xl font-serif-display font-bold text-white">
            Personalize This Gift
          </h2>
        </div>

        <p className="text-xs text-slate-300 font-light mb-6">
          Add the birthday person's name so their surprise feels extra special and custom!
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <div>
            <label className="block text-xs font-medium text-pink-200 mb-1">
              Birthday Person's Name:
            </label>
            <input
              type="text"
              value={recipient}
              onChange={(e) => setRecipient(e.target.value)}
              placeholder="e.g. Angel, Priya, Alex"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-pink-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-pink-400"
            />
          </div>

          <div>
            <label className="block text-xs font-medium text-pink-200 mb-1">
              Your Name / Sign-off (Optional):
            </label>
            <input
              type="text"
              value={sender}
              onChange={(e) => setSender(e.target.value)}
              placeholder="e.g. Someone who appreciates you"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900/80 border border-pink-500/30 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-pink-400"
            />
          </div>

          <div className="flex justify-end gap-3 mt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 rounded-xl text-xs text-slate-300 hover:bg-white/10"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="glass-button-gold px-6 py-2.5 rounded-xl text-xs font-bold text-slate-950 flex items-center gap-1.5 shadow-lg"
            >
              <Check className="w-4 h-4" />
              <span>Save & Apply</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
