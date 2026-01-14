import { Search, Play, Plus } from 'lucide-react';

interface ChatItem {
  id: string;
  title: string;
  preview: string;
  timestamp: string;
  type?: 'audio' | 'images';
  media?: string[];
}

export default function ChatHistory() {
  const chatItems: ChatItem[] = [
    {
      id: '1',
      title: 'Audio Generate',
      preview: 'Design thinking is a problem-solving approach .....',
      timestamp: 'Just now',
      type: 'audio',
    },
    {
      id: '2',
      title: 'E-Commerce Website Code',
      preview: 'Design thinking is a problem-solving approach.....',
      timestamp: '2 Min ago',
      type: 'images',
      media: [
        'https://images.pexels.com/photos/1640777/pexels-photo-1640777.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/1279330/pexels-photo-1279330.jpeg?auto=compress&cs=tinysrgb&w=200',
      ],
    },
    {
      id: '3',
      title: 'Design Thinking',
      preview: 'Design thinking is a problem-solving approach .....',
      timestamp: '1 Hr ago',
    },
    {
      id: '4',
      title: 'E-Commerce Website Code',
      preview: 'Design thinking is a problem-solving approach.....',
      timestamp: 'Just now',
      type: 'images',
      media: [
        'https://images.pexels.com/photos/6208086/pexels-photo-6208086.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/3473569/pexels-photo-3473569.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/4751978/pexels-photo-4751978.jpeg?auto=compress&cs=tinysrgb&w=200',
        'https://images.pexels.com/photos/2132250/pexels-photo-2132250.jpeg?auto=compress&cs=tinysrgb&w=200',
      ],
    },
  ];

  return (
    <div className="w-96 bg-gray-100 h-screen flex flex-col">
      <div className="p-6 bg-white">
        <div className="flex items-center gap-2 mb-4">
          <h2 className="text-xl font-bold text-gray-900">Chat History</h2>
          <span className="bg-gray-200 text-gray-700 text-sm px-2 py-1 rounded-full">15</span>
        </div>

        <div className="relative">
          <input
            type="text"
            placeholder="Search Chat Group"
            className="w-full pl-4 pr-10 py-3 bg-gray-100 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-gray-300"
          />
          <Search className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {chatItems.map((item) => (
          <div
            key={item.id}
            className="p-4 bg-white border-b border-gray-200 hover:bg-gray-50 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between mb-2">
              <h3 className="font-semibold text-gray-900">{item.title}</h3>
              <span className="text-xs text-gray-500">{item.timestamp}</span>
            </div>

            <p className="text-sm text-gray-600 mb-3">{item.preview}</p>

            {item.type === 'audio' && (
              <div className="flex items-center gap-2 bg-gray-50 rounded-lg p-3">
                <button className="w-8 h-8 bg-gray-900 rounded-full flex items-center justify-center hover:bg-gray-800 transition-colors">
                  <Play size={16} fill="white" className="text-white ml-0.5" />
                </button>
                <div className="flex-1 flex items-center gap-0.5">
                  {Array.from({ length: 40 }).map((_, i) => (
                    <div
                      key={i}
                      className="w-1 bg-gray-400 rounded-full"
                      style={{ height: `${Math.random() * 20 + 5}px` }}
                    ></div>
                  ))}
                </div>
                <span className="text-xs text-gray-600">2:40</span>
              </div>
            )}

            {item.type === 'images' && item.media && (
              <div className="grid grid-cols-3 gap-2">
                {item.media.slice(0, 3).map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    alt=""
                    className="w-full h-20 object-cover rounded-lg"
                  />
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-4 bg-white border-t border-gray-200">
        <button className="w-full bg-gradient-to-r from-pink-400 to-orange-300 text-white py-3 rounded-lg font-medium hover:opacity-90 transition-opacity flex items-center justify-center gap-2">
          <Plus size={20} />
          Add New Group
        </button>
      </div>
    </div>
  );
}
