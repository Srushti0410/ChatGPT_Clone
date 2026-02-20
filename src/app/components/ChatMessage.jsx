import { User, Sparkles, Copy, ThumbsUp, ThumbsDown, RotateCw } from 'lucide-react';
import { useState } from 'react';

export function ChatMessage({ message, theme }) {
  const [showActions, setShowActions] = useState(false);
  const [copied, setCopied] = useState(false);
  const isUser = message.role === 'user';

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className={`group py-8 px-6 ${
        isUser 
          ? 'bg-transparent' 
          : theme === 'dark' ? 'bg-[#2d2d2d]' : 'bg-[#f7f7f8]'
      }`}
      onMouseEnter={() => setShowActions(true)}
      onMouseLeave={() => setShowActions(false)}
    >
      <div className="max-w-3xl mx-auto flex gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div
            className={`w-8 h-8 rounded-full flex items-center justify-center ${
              isUser
                ? 'bg-gradient-to-br from-purple-500 to-pink-500'
                : 'bg-[#10a37f]'
            }`}
          >
            {isUser ? (
              <User className="w-5 h-5 text-white" />
            ) : (
              <Sparkles className="w-5 h-5 text-white" />
            )}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 min-w-0">
          <div className="prose prose-sm max-w-none">
            <div className={`whitespace-pre-wrap break-words ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`}>
              {message.content}
            </div>
          </div>

          {/* Actions */}
          {!isUser && (
            <div
              className={`flex gap-2 mt-3 transition-opacity ${
                showActions ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <button
                onClick={handleCopy}
                className={`p-1.5 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
                title={copied ? 'Copied!' : 'Copy'}
              >
                <Copy className={`w-4 h-4 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`} />
              </button>
              <button
                className={`p-1.5 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
                title="Good response"
              >
                <ThumbsUp className={`w-4 h-4 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`} />
              </button>
              <button
                className={`p-1.5 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
                title="Bad response"
              >
                <ThumbsDown className={`w-4 h-4 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`} />
              </button>
              <button
                className={`p-1.5 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
                title="Regenerate"
              >
                <RotateCw className={`w-4 h-4 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`} />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}