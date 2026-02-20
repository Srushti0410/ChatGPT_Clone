import { Send, Paperclip } from 'lucide-react';
import { useState } from 'react';

export function ChatInput({ onSendMessage, disabled, theme }) {
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Form validation
    if (!message.trim()) {
      setError('Message cannot be empty');
      return;
    }
    
    if (message.trim().length < 2) {
      setError('Message must be at least 2 characters');
      return;
    }
    
    if (!disabled) {
      onSendMessage(message);
      setMessage('');
      setError('');
    }
  };

  const handleChange = (e) => {
    setMessage(e.target.value);
    if (error && e.target.value.trim().length >= 2) {
      setError('');
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className={`border-t ${theme === 'dark' ? 'border-white/10 bg-[#171717]' : 'border-black/10 bg-white'}`}>
      <div className="max-w-3xl mx-auto p-4">
        <form onSubmit={handleSubmit} className="relative">
          <div className={`flex items-end gap-2 rounded-3xl shadow-sm focus-within:shadow-md transition-shadow ${
            theme === 'dark' 
              ? 'bg-[#2d2d2d] border border-white/10' 
              : 'bg-white border border-black/10'
          } ${error ? 'border-red-500' : ''}`}>
            <button
              type="button"
              className={`p-3 rounded-full transition-colors flex-shrink-0 ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
            >
              <Paperclip className={`w-5 h-5 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`} />
            </button>
            
            <textarea
              value={message}
              onChange={handleChange}
              onKeyDown={handleKeyDown}
              placeholder="Message ChatGPT"
              disabled={disabled}
              className={`flex-1 resize-none bg-transparent py-3 px-2 max-h-52 outline-none ${
                theme === 'dark' ? 'text-white placeholder:text-[#8e8ea0]' : 'text-[#0d0d0d] placeholder:text-[#8e8ea0]'
              }`}
              rows={1}
              style={{
                minHeight: '24px',
                maxHeight: '200px',
                height: 'auto',
                overflowY: message.split('\n').length > 8 ? 'auto' : 'hidden'
              }}
            />

            <button
              type="submit"
              disabled={!message.trim() || disabled}
              className={`p-3 rounded-full transition-colors flex-shrink-0 ${
                message.trim() && !disabled
                  ? theme === 'dark'
                    ? 'bg-white hover:bg-gray-200 text-black'
                    : 'bg-[#0d0d0d] hover:bg-[#2d2d2d] text-white'
                  : 'bg-transparent text-[#0d0d0d]/30 cursor-not-allowed'
              }`}
            >
              <Send className="w-5 h-5" />
            </button>
          </div>
          
          {error && (
            <p className="text-xs text-red-500 mt-2 ml-2">
              {error}
            </p>
          )}
          
          <p className="text-xs text-center text-[#8e8ea0] mt-3">
            ChatGPT can make mistakes. Check important info.
          </p>
        </form>
      </div>
    </div>
  );
}