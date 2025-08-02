import React from 'react';

function App() {
  return (
    <div className="flex flex-col h-screen w-full">
      <header className="bg-slate-800 text-white px-6 py-4 shadow-md">
        <h1 className="text-xl font-semibold">Document Q&A System</h1>
      </header>
      <main className="flex-1 p-8 flex flex-col items-center justify-center">
        <div className="max-w-md text-center">
          <h2 className="text-2xl font-bold mb-4">Welcome to Document Q&A</h2>
          <p className="text-gray-600">Upload documents from Google Drive and ask questions about them.</p>
        </div>
      </main>
    </div>
  );
}

export default App;
