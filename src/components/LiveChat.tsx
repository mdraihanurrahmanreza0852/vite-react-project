import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface LiveChatSettings {
  messenger: string;
  whatsapp: string;
}

const defaultLiveChatSettings: LiveChatSettings = {
  messenger: 'https://m.me/iftiak.ahmed.rafan?hash=AbZzBOGOchXtHx81&source=qr_link_share',
  whatsapp: 'https://api.whatsapp.com/send/?phone=%2B8801616356955&text&type=phone_number&app_absent=0&wame_ctl=1'
};

export function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [settings] = useLocalStorage('site-settings', { liveChat: defaultLiveChatSettings });
  const liveChatSettings = settings.liveChat || defaultLiveChatSettings;

  return (
    <>
      {/* Floating Chat Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 z-50"
      >
        <div className="relative w-16 h-16">
          {/* Pulse animation */}
          {!isOpen && (
            <span className="absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75 animate-ping"></span>
          )}

          {/* Button core */}
          <div className="relative w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center text-white shadow-lg hover:scale-105 transition-transform duration-300">
            {isOpen ? <X className="w-6 h-6" /> : <MessageCircle className="w-6 h-6" />}
          </div>
        </div>
      </button>

      {/* Chat Options Panel */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 bg-white rounded-xl shadow-xl border border-gray-200 p-4 z-50 w-64">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">Contact Us</h3>
          <div className="space-y-3">
            {/* Messenger Link */}
            <a
              href={liveChatSettings.messenger}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-3 bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
                <MessageCircle className="h-4 w-4 text-white" />
              </div>
              <span className="text-blue-700 font-medium">Messenger</span>
            </a>

            {/* WhatsApp Link */}
            <a
              href={liveChatSettings.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center space-x-3 p-3 bg-green-50 hover:bg-green-100 rounded-lg transition-colors"
            >
              <div className="w-8 h-8 bg-green-600 rounded-full flex items-center justify-center">
                <MessageCircle className="h-4 w-4 text-white" />
              </div>
              <span className="text-green-700 font-medium">WhatsApp</span>
            </a>
          </div>
        </div>
      )}
    </>
  );
}
