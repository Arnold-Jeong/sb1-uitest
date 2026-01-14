import {
  Video,
  Heart,
  ChevronLeft,
  ChevronRight,
  Bookmark,
  Copy,
  Edit,
  ThumbsUp,
  ThumbsDown,
  RotateCcw,
  Link2,
  Share2,
  Smile,
  List,
  Upload,
  Mic,
  Send
} from 'lucide-react';

interface Message {
  id: string;
  type: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

export default function ChatDetail() {
  const messages: Message[] = [
    {
      id: '1',
      type: 'user',
      content: 'Tell me about Design Thinking.',
      timestamp: '2 Mini ago'
    },
    {
      id: '2',
      type: 'assistant',
      content: 'Design thinking is a problem-solving approach that emphasizes empathy, creativity, and collaboration. It involves understanding the needs and perspectives of users, generating innovative ideas, and rapidly prototyping and testing solutions.',
      timestamp: '2 Mini ago'
    },
    {
      id: '3',
      type: 'user',
      content: 'What are the key principles of design?',
      timestamp: '2 Mini ago'
    }
  ];

  return (
    <div className="flex-1 bg-white flex flex-col h-screen">
      <div className="p-6 border-b border-gray-200">
        <h1 className="text-2xl font-bold text-gray-900">Design Thinking</h1>
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.map((message, index) => (
          <div key={message.id}>
            {message.type === 'user' ? (
              <div className="flex justify-end">
                <div className="max-w-2xl">
                  <div className="bg-pink-100 rounded-2xl p-4 mb-2">
                    <div className="flex items-start gap-3">
                      <img
                        src="https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg?auto=compress&cs=tinysrgb&w=100"
                        alt="User"
                        className="w-10 h-10 rounded-full"
                      />
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <button className="hover:opacity-70 transition-opacity">
                            <Video size={18} className="text-gray-600" />
                          </button>
                          <button className="hover:opacity-70 transition-opacity">
                            <Heart size={18} className="text-gray-600" />
                          </button>
                          <span className="text-xs text-gray-500 ml-auto">{message.timestamp}</span>
                        </div>
                        <p className="text-gray-900">{message.content}</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 justify-end">
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Bookmark size={16} />
                      Save Question
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Copy size={16} />
                      Copy Question
                    </button>
                    <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                      <Edit size={16} />
                      Edit
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="max-w-4xl">
                {index === 1 && (
                  <div className="flex items-center gap-2 mb-3">
                    <button className="hover:opacity-70 transition-opacity">
                      <ChevronLeft size={20} className="text-gray-600" />
                    </button>
                    <span className="text-sm text-gray-600">3/3</span>
                    <button className="hover:opacity-70 transition-opacity">
                      <ChevronRight size={20} className="text-gray-600" />
                    </button>
                  </div>
                )}

                <div className="bg-gray-100 rounded-2xl p-6 mb-3">
                  <div className="flex items-center gap-3 mb-3">
                    <button className="hover:opacity-70 transition-opacity">
                      <Video size={18} className="text-gray-600" />
                    </button>
                    <button className="hover:opacity-70 transition-opacity">
                      <Heart size={18} className="text-gray-600" />
                    </button>
                    <span className="text-xs text-gray-500 ml-auto">{message.timestamp}</span>
                  </div>
                  <p className="text-gray-900 leading-relaxed">{message.content}</p>

                  <div className="flex items-center gap-3 mt-4">
                    <button className="hover:opacity-70 transition-opacity">
                      <ThumbsUp size={18} className="text-gray-600" />
                    </button>
                    <button className="hover:opacity-70 transition-opacity">
                      <ThumbsDown size={18} className="text-gray-600" />
                    </button>
                  </div>
                </div>

                <div className="flex items-center gap-2 flex-wrap">
                  <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Copy size={16} />
                    Copy Text
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <RotateCcw size={16} />
                    Regenerated Response
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Link2 size={16} />
                    Copy Link
                  </button>
                  <button className="flex items-center gap-1 px-3 py-1.5 text-sm text-gray-600 hover:bg-gray-100 rounded-lg transition-colors">
                    <Share2 size={16} />
                    Share
                  </button>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>

      <div className="p-6 border-t border-gray-200">
        <div className="max-w-4xl mx-auto">
          <div className="flex items-center gap-2 mb-3">
            <button className="px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
              Prompt
            </button>
            <button className="px-4 py-2 bg-gray-900 text-white text-sm rounded-lg hover:bg-gray-800 transition-colors">
              Upload File
            </button>
          </div>

          <div className="bg-gray-100 rounded-2xl p-4">
            <div className="flex items-center gap-3 mb-3">
              <button className="hover:opacity-70 transition-opacity">
                <Smile size={20} className="text-gray-600" />
              </button>
              <button className="hover:opacity-70 transition-opacity">
                <List size={20} className="text-gray-600" />
              </button>
              <button className="hover:opacity-70 transition-opacity">
                <Bookmark size={20} className="text-gray-600" />
              </button>
              <button className="hover:opacity-70 transition-opacity">
                <Upload size={20} className="text-gray-600" />
              </button>
            </div>

            <div className="flex items-center gap-3">
              <button className="hover:opacity-70 transition-opacity">
                <Mic size={20} className="text-gray-600" />
              </button>
              <input
                type="text"
                placeholder="Ask Me anything ...."
                className="flex-1 bg-transparent outline-none text-gray-900 placeholder-gray-500"
              />
              <button className="hover:opacity-70 transition-opacity">
                <Send size={20} className="text-gray-600" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
