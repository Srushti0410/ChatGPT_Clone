import { Plus, MessageSquare, Trash2, Edit3, MoreHorizontal, PanelLeftClose } from 'lucide-react';
import { useState } from 'react';

export function Sidebar({ conversations, activeConversation, onSelectConversation, onNewChat, onDeleteConversation, onToggleSidebar, theme }) {
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [hoveredId, setHoveredId] = useState(null);

  const handleEdit = (conversation) => {
    setEditingId(conversation.id);
    setEditTitle(conversation.title);
  };

  const handleSaveEdit = (id) => {
    // In a real app, this would update the conversation title
    setEditingId(null);
  };

  return (
    <div className={`w-64 flex flex-col h-screen ${theme === 'dark' ? 'bg-[#171717] text-white' : 'bg-[#f9f9f9] text-[#0d0d0d] border-r border-black/10'}`}>
      {/* Header */}
      <div className={`p-3 flex items-center justify-between border-b ${theme === 'dark' ? 'border-white/10' : 'border-black/10'}`}>
        <button
          onClick={onToggleSidebar}
          className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
        >
          <PanelLeftClose className="w-5 h-5" />
        </button>
        <button
          onClick={onNewChat}
          className={`p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'}`}
        >
          <Plus className="w-5 h-5" />
        </button>
      </div>

      {/* Conversations List */}
      <div className="flex-1 overflow-y-auto px-2 py-3 space-y-1">
        {conversations.map((conversation) => (
          <div
            key={conversation.id}
            onMouseEnter={() => setHoveredId(conversation.id)}
            onMouseLeave={() => setHoveredId(null)}
            className={`group relative rounded-lg transition-colors ${
              activeConversation === conversation.id
                ? theme === 'dark' ? 'bg-white/10' : 'bg-black/10'
                : theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'
            }`}
          >
            <button
              onClick={() => onSelectConversation(conversation.id)}
              className="w-full text-left p-3 pr-10 flex items-center gap-3"
            >
              <MessageSquare className="w-4 h-4 flex-shrink-0" />
              {editingId === conversation.id ? (
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onBlur={() => handleSaveEdit(conversation.id)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSaveEdit(conversation.id)}
                  className={`flex-1 rounded px-2 py-1 text-sm outline-none ${theme === 'dark' ? 'bg-white/10' : 'bg-black/10'}`}
                  autoFocus
                />
              ) : (
                <span className="flex-1 truncate text-sm">{conversation.title}</span>
              )}
            </button>
            
            {hoveredId === conversation.id && (
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex gap-1">
                <button
                  onClick={() => handleEdit(conversation)}
                  className={`p-1.5 rounded transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => onDeleteConversation(conversation.id)}
                  className={`p-1.5 rounded transition-colors ${theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/10'}`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* User Section */}
      <div className={`border-t p-3 ${theme === 'dark' ? 'border-white/10' : 'border-black/10'}`}>
        <button className={`w-full flex items-center gap-3 p-2 rounded-lg transition-colors ${theme === 'dark' ? 'hover:bg-white/5' : 'hover:bg-black/5'}`}>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center text-sm font-medium">
            U
          </div>
          <span className="flex-1 text-left text-sm">User Account</span>
          <MoreHorizontal className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}