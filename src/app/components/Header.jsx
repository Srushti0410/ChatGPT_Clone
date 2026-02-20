import { PanelLeft, Moon, Sun } from 'lucide-react';

export function Header({ onToggleSidebar, sidebarOpen, theme, onToggleTheme }) {
  return (
    <div className={`p-3 border-b ${theme === 'dark' ? 'border-white/10' : 'border-black/10'}`}>
      <div className="flex items-center justify-between">
        {!sidebarOpen && (
          <button
            onClick={onToggleSidebar}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
          >
            <PanelLeft className="w-5 h-5" />
          </button>
        )}
        
        <div className="ml-auto">
          <button
            onClick={onToggleTheme}
            className={`p-2 rounded-lg transition-colors ${
              theme === 'dark' ? 'hover:bg-white/10' : 'hover:bg-black/5'
            }`}
            title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? (
              <Sun className="w-5 h-5" />
            ) : (
              <Moon className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
