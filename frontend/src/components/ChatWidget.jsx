import React, { useState } from 'react';
import { X, MessageCircle } from 'lucide-react';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      {/* Chat Popup */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 bg-white rounded-lg shadow-2xl z-50 animate-in slide-in-from-bottom-5">
          <div className="bg-blue-500 text-white p-4 rounded-t-lg flex justify-between items-center">
            <div className="flex items-center space-x-3">
              <img
                src="https://images.unsplash.com/photo-1573166364366-3f4f8b1857ea?crop=entropy&cs=srgb&fm=jpg&q=85&w=50&h=50"
                alt="Maria"
                className="w-10 h-10 rounded-full"
              />
              <div>
                <h3 className="font-semibold">Maria</h3>
                <p className="text-xs">IT Consultant</p>
              </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="hover:bg-blue-600 rounded p-1 transition-colors">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4">
            <div className="bg-gray-100 rounded-lg p-3 mb-4">
              <p className="text-sm text-gray-700">
                Hi! I'm Maria, your IT consultant. How can I help you today?
              </p>
            </div>
            <input
              type="text"
              placeholder="Type your message..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>
      )}

      {/* Chat Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 bg-blue-500 text-white rounded-full shadow-lg hover:bg-blue-600 transition-all hover:scale-110 z-50 flex items-center justify-center"
      >
        <MessageCircle className="w-7 h-7" />
      </button>
    </>
  );
};

export default ChatWidget;