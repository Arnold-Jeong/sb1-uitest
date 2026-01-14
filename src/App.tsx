import Sidebar from './components/Sidebar';
import ChatHistory from './components/ChatHistory';
import ChatDetail from './components/ChatDetail';

function App() {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-100">
      <Sidebar />
      <ChatHistory />
      <ChatDetail />
    </div>
  );
}

export default App;
