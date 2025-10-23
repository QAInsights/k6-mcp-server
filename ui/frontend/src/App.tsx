import React from 'react';
import ChatInterface from './components/ChatInterface';
import TestResults from './components/TestResults';

function App() {
  return (
    <div className="min-h-screen bg-gray-100">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">k6 MCP Chat Interface</h1>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <ChatInterface />
          <TestResults />
        </div>
      </div>
    </div>
  );
}

export default App;