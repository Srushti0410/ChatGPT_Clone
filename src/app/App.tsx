import { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Sidebar } from './components/Sidebar';
import { MessageList } from './components/MessageList';
import { ChatInput } from './components/ChatInput';
import { EmptyState } from './components/EmptyState';

export default function App() {
  // Theme state with localStorage persistence
  const [theme, setTheme] = useState(() => {
    const savedTheme = localStorage.getItem('chatgpt-theme');
    return savedTheme || 'light';
  });
  
  const [sidebarOpen, setSidebarOpen] = useState(true);
  
  // Save conversations to localStorage
  const [conversations, setConversations] = useState(() => {
    const savedConversations = localStorage.getItem('chatgpt-conversations');
    if (savedConversations) {
      return JSON.parse(savedConversations);
    }
    return [
      {
        id: 1,
        title: 'React Best Practices',
        messages: [
          { id: 1, role: 'user', content: 'What are the best practices for React development?' },
          { 
            id: 2, 
            role: 'assistant', 
            content: 'Here are some key React best practices:\n\n1. Use functional components with hooks instead of class components\n2. Keep components small and focused on a single responsibility\n3. Use proper key props when rendering lists\n4. Avoid unnecessary re-renders with React.memo and useMemo\n5. Use custom hooks to share logic between components\n6. Follow consistent naming conventions\n7. Keep your component tree shallow\n8. Use PropTypes or TypeScript for type checking\n\nWould you like me to elaborate on any of these points?' 
          },
        ],
      },
      {
        id: 2,
        title: 'JavaScript Array Methods',
        messages: [
          { id: 1, role: 'user', content: 'Explain JavaScript array methods' },
          { 
            id: 2, 
            role: 'assistant', 
            content: 'JavaScript has many powerful array methods. Here are the most commonly used ones:\n\n• map() - Creates a new array by transforming each element\n• filter() - Creates a new array with elements that pass a test\n• reduce() - Reduces an array to a single value\n• forEach() - Executes a function for each array element\n• find() - Returns the first element that matches a condition\n• some() - Tests if at least one element passes a test\n• every() - Tests if all elements pass a test\n\nEach method is useful in different scenarios. Would you like examples of any specific method?' 
          },
        ],
      },
      {
        id: 3,
        title: 'CSS Grid Layout',
        messages: [
          { id: 1, role: 'user', content: 'How does CSS Grid work?' },
          { 
            id: 2, 
            role: 'assistant', 
            content: 'CSS Grid is a powerful layout system that allows you to create two-dimensional layouts. Here\'s a basic overview:\n\nKey Concepts:\n• Grid Container - Parent element with display: grid\n• Grid Items - Direct children of the grid container\n• Grid Lines - Dividing lines that make up the structure\n• Grid Tracks - Space between grid lines (rows/columns)\n• Grid Cells - Single unit of the grid\n• Grid Areas - Rectangular space spanning multiple cells\n\nBasic syntax:\n```css\n.container {\n  display: grid;\n  grid-template-columns: 1fr 1fr 1fr;\n  grid-gap: 20px;\n}\n```\n\nThis creates a 3-column grid with equal widths and 20px spacing.' 
          },
        ],
      },
    ];
  });
  const [activeConversation, setActiveConversation] = useState(1);
  const [isTyping, setIsTyping] = useState(false);

  // useEffect for theme persistence
  useEffect(() => {
    localStorage.setItem('chatgpt-theme', theme);
    document.documentElement.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  // useEffect for conversation persistence
  useEffect(() => {
    localStorage.setItem('chatgpt-conversations', JSON.stringify(conversations));
  }, [conversations]);

  const activeChat = conversations.find(c => c.id === activeConversation);

  const handleToggleTheme = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleNewChat = () => {
    const newId = Math.max(...conversations.map(c => c.id), 0) + 1;
    const newConversation = {
      id: newId,
      title: 'New Chat',
      messages: [],
    };
    setConversations([newConversation, ...conversations]);
    setActiveConversation(newId);
  };

  const handleDeleteConversation = (id) => {
    const updatedConversations = conversations.filter(c => c.id !== id);
    setConversations(updatedConversations);
    
    if (activeConversation === id && updatedConversations.length > 0) {
      setActiveConversation(updatedConversations[0].id);
    } else if (updatedConversations.length === 0) {
      handleNewChat();
    }
  };

  const handleSendMessage = (content) => {
    const userMessage = {
      id: Date.now(),
      role: 'user',
      content,
    };

    // Add user message
    setConversations(conversations.map(conv => {
      if (conv.id === activeConversation) {
        const updatedMessages = [...conv.messages, userMessage];
        const newTitle = conv.messages.length === 0 
          ? content.slice(0, 30) + (content.length > 30 ? '...' : '')
          : conv.title;
        
        return { ...conv, messages: updatedMessages, title: newTitle };
      }
      return conv;
    }));

    // Simulate AI response
    setIsTyping(true);
    setTimeout(() => {
      const aiMessage = {
        id: Date.now() + 1,
        role: 'assistant',
        content: generateMockResponse(content),
      };

      setConversations(conversations.map(conv => {
        if (conv.id === activeConversation) {
          return { ...conv, messages: [...conv.messages, userMessage, aiMessage] };
        }
        return conv;
      }));
      setIsTyping(false);
    }, 1000);
  };

  const generateMockResponse = (userMessage) => {
    const responses = [
      "That's a great question! Based on what you've asked, here are some thoughts:\n\nThis is a complex topic that involves several key concepts. Let me break it down for you step by step.\n\nFirst, it's important to understand the fundamental principles at play. Second, we need to consider the practical applications. Finally, we should think about potential challenges and solutions.\n\nWould you like me to dive deeper into any specific aspect?",
      "I'd be happy to help you with that! Here's what I can tell you:\n\nThe approach you should take depends on several factors. Let me outline the main considerations:\n\n1. Understanding the context and requirements\n2. Evaluating different options available\n3. Implementing the best solution for your needs\n4. Testing and refining the approach\n\nIs there a particular area you'd like me to focus on?",
      "Excellent question! Let me provide you with a comprehensive answer.\n\nThere are multiple ways to approach this, each with its own advantages:\n\n• Option A offers simplicity and ease of use\n• Option B provides more flexibility and control\n• Option C is best for performance-critical scenarios\n\nThe best choice really depends on your specific use case and requirements. What are you trying to achieve?",
    ];
    
    return responses[Math.floor(Math.random() * responses.length)];
  };

  return (
    <div className={`flex h-screen ${theme === 'dark' ? 'bg-[#171717] text-white' : 'bg-white text-[#0d0d0d]'}`}>
      {/* Sidebar */}
      {sidebarOpen && (
        <Sidebar
          conversations={conversations}
          activeConversation={activeConversation}
          onSelectConversation={setActiveConversation}
          onNewChat={handleNewChat}
          onDeleteConversation={handleDeleteConversation}
          onToggleSidebar={() => setSidebarOpen(false)}
          theme={theme}
        />
      )}

      {/* Main Chat Area */}
      <div className="flex-1 flex flex-col">
        <Header
          onToggleSidebar={() => setSidebarOpen(!sidebarOpen)}
          sidebarOpen={sidebarOpen}
          theme={theme}
          onToggleTheme={handleToggleTheme}
        />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto">
          {activeChat && activeChat.messages.length === 0 ? (
            <EmptyState onSendMessage={handleSendMessage} theme={theme} />
          ) : (
            <MessageList
              messages={activeChat?.messages || []}
              isTyping={isTyping}
              theme={theme}
            />
          )}
        </div>

        {/* Input */}
        <ChatInput onSendMessage={handleSendMessage} disabled={isTyping} theme={theme} />
      </div>
    </div>
  );
}
