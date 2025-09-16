
import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import ChatInterface from './components/ChatInterface';

const App: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col">
      <div 
        className="absolute top-0 left-0 w-full h-full bg-cover bg-center opacity-10" 
        style={{backgroundImage: "url('https://picsum.photos/seed/agriculture/1920/1080')"}}
      ></div>
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-white via-green-50/50 to-white"></div>
      
      <div className="relative z-10 flex flex-col flex-grow">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <ChatInterface />
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default App;
