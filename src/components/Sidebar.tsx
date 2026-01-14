import { MessageSquare, MessageCircle, Library, Bookmark, Heart, History, BarChart3, Settings, LogOut, Sun, Moon } from 'lucide-react';
import { useState } from 'react';

export default function Sidebar() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  const menuItems = [
    { icon: MessageSquare, label: 'Chat Generator', count: null, active: true },
    { icon: MessageCircle, label: 'Feedback', count: 16, active: false },
    { icon: Library, label: 'Prompt Library', count: 18, active: false },
    { icon: Bookmark, label: 'My Saves', count: 10, active: false },
    { icon: Heart, label: 'Favorite', count: 13, active: false },
    { icon: History, label: 'History', count: 15, active: false },
    { icon: BarChart3, label: 'Statistics', count: null, active: false },
    { icon: Settings, label: 'Settings', count: null, active: false },
  ];

  return (
    <div className="w-64 bg-[#1a1f3a] text-white flex flex-col h-screen">
      <div className="p-6">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
            <div className="w-2 h-2 bg-green-400 rounded-full"></div>
            <div className="w-2 h-2 bg-red-400 rounded-full"></div>
          </div>
          <h1 className="text-xl font-bold">CHaT BoT</h1>
        </div>
      </div>

      <nav className="flex-1 px-3">
        {menuItems.map((item, index) => (
          <button
            key={index}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
              item.active
                ? 'bg-gradient-to-r from-pink-400 to-orange-300 text-gray-900'
                : 'hover:bg-white/5'
            }`}
          >
            <item.icon size={20} />
            <span className="flex-1 text-left">{item.label}</span>
            {item.count && (
              <span className="text-sm bg-white/10 px-2 py-0.5 rounded">{item.count}</span>
            )}
          </button>
        ))}

        <button className="w-full flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors">
          <LogOut size={20} />
          <span className="flex-1 text-left">Log Out</span>
        </button>
      </nav>

      <div className="p-4 space-y-4">
        <div className="flex items-center gap-2 bg-white/5 rounded-full p-1 w-fit">
          <button
            onClick={() => setIsDarkMode(false)}
            className={`p-2 rounded-full transition-colors ${
              !isDarkMode ? 'bg-yellow-400 text-gray-900' : 'text-gray-400'
            }`}
          >
            <Sun size={18} />
          </button>
          <button
            onClick={() => setIsDarkMode(true)}
            className={`p-2 rounded-full transition-colors ${
              isDarkMode ? 'bg-gray-600' : 'text-gray-400'
            }`}
          >
            <Moon size={18} />
          </button>
        </div>

        <div className="flex items-center gap-3 p-3 bg-white/5 rounded-lg">
          <img
            src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100"
            alt="Profile"
            className="w-10 h-10 rounded-full"
          />
          <div className="flex-1">
            <p className="text-sm font-medium">Adam Williams</p>
            <p className="text-xs text-gray-400">info@gmail.com</p>
          </div>
          <span className="text-xs bg-white/10 px-2 py-1 rounded">Basic</span>
        </div>

        <button className="w-full bg-white text-gray-900 py-3 rounded-lg font-medium hover:bg-gray-100 transition-colors flex items-center justify-center gap-2">
          <span>✨</span> Upgrade To pro
        </button>
      </div>
    </div>
  );
}
