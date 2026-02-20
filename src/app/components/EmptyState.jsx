import { Lightbulb, Compass, Code, Sparkles } from 'lucide-react';

export function EmptyState({ onSendMessage, theme }) {
  const examples = [
    {
      icon: Lightbulb,
      title: 'Explain quantum computing',
      subtitle: 'in simple terms'
    },
    {
      icon: Compass,
      title: 'Got any creative ideas',
      subtitle: 'for a 10 year old\'s birthday?'
    },
    {
      icon: Code,
      title: 'How do I make an HTTP request',
      subtitle: 'in JavaScript?'
    },
    {
      icon: Sparkles,
      title: 'Give me ideas',
      subtitle: 'for what to do with my kids\' art'
    }
  ];

  return (
    <div className="flex-1 flex items-center justify-center p-6">
      <div className="max-w-3xl w-full space-y-8">
        {/* Logo and Title */}
        <div className="text-center space-y-4">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#10a37f] mb-4">
            <Sparkles className="w-8 h-8 text-white" />
          </div>
          <h1 className={`text-4xl font-medium ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`}>
            How can I help you today?
          </h1>
        </div>

        {/* Example Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {examples.map((example, index) => {
            const Icon = example.icon;
            return (
              <button
                key={index}
                onClick={() => onSendMessage(`${example.title} ${example.subtitle}`)}
                className={`p-4 rounded-2xl border transition-colors text-left group ${
                  theme === 'dark'
                    ? 'border-white/10 hover:bg-white/5'
                    : 'border-black/10 hover:bg-black/5'
                }`}
              >
                <div className="flex items-start gap-3">
                  <Icon className={`w-5 h-5 flex-shrink-0 mt-0.5 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`} />
                  <div>
                    <p className={`mb-1 ${theme === 'dark' ? 'text-white' : 'text-[#0d0d0d]'}`}>{example.title}</p>
                    <p className="text-sm text-[#8e8ea0]">{example.subtitle}</p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}