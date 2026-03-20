import { useState } from 'react';
import Header from './components/Header';
import ChatPanel from './components/ChatPanel';
import ResultsPanel from './components/ResultsPanel';

export default function App() {
  const [result, setResult] = useState(null);

  return (
    <div className="min-h-screen bg-eco-50 flex flex-col">
      <Header />

      <main className="flex-1 max-w-6xl w-full mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 h-full">

          {/* Chat — 3/5 del ancho en desktop */}
          <div className="lg:col-span-3 flex flex-col" style={{ height: 'calc(100vh - 112px)' }}>
            <ChatPanel onResult={setResult} />
          </div>

          {/* Results — 2/5 del ancho en desktop */}
          <div
            className="lg:col-span-2 overflow-y-auto chat-scroll"
            style={{ height: 'calc(100vh - 112px)' }}
          >
            <ResultsPanel result={result} />
          </div>
        </div>
      </main>
    </div>
  );
}
