import React from 'react';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import InvestorConsole from './components/InvestorConsole';
import ManagerConsole from './components/ManagerConsole';
import Footer from './components/Footer';
import { useWeb3 } from './hooks/useWeb3';

function App() {
  const web3 = useWeb3();

  return (
    <div className="min-h-screen relative overflow-hidden bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-primary/5 via-background to-background">
      {/* Subtle ambient glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-primary/5 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-primary/5 blur-[150px] pointer-events-none"></div>

      <Header web3={web3} />
      <Sidebar />
      <div className="flex flex-col min-h-screen xl:ml-64 relative z-10">
        <main className="flex-1 pt-32 pb-20 px-8 xl:px-12 w-full">
          {web3.isOwner ? <ManagerConsole web3={web3} /> : <InvestorConsole web3={web3} />}
        </main>
        <Footer />
      </div>
    </div>
  );
}

export default App;
