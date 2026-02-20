import { ChatMessage } from './ChatMessage';

export function MessageList({ messages, isTyping, theme }) {
  return (
    <div>
      {messages.map((message) => (
        <ChatMessage key={message.id} message={message} theme={theme} />
      ))}
      {isTyping && (
        <div className={`py-8 px-6 ${theme === 'dark' ? 'bg-[#2d2d2d]' : 'bg-[#f7f7f8]'}`}>
          <div className="max-w-3xl mx-auto flex gap-6">
            <div className="w-8 h-8 rounded-full bg-[#10a37f] flex items-center justify-center flex-shrink-0">
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
            </div>
            <div className="flex-1 pt-2">
              <div className="flex gap-1">
                <div className={`w-2 h-2 rounded-full animate-pulse ${theme === 'dark' ? 'bg-white/20' : 'bg-black/20'}`} />
                <div className={`w-2 h-2 rounded-full animate-pulse ${theme === 'dark' ? 'bg-white/20' : 'bg-black/20'}`} style={{ animationDelay: '150ms' }} />
                <div className={`w-2 h-2 rounded-full animate-pulse ${theme === 'dark' ? 'bg-white/20' : 'bg-black/20'}`} style={{ animationDelay: '300ms' }} />
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
