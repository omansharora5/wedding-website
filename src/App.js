import React, { useState } from 'react';
import Header from './components/Header';
import Logo from './components/Logo';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import CouplesPage from './pages/CouplesPage';
import PlannerPage from './pages/PlannerPage';
import PitchAIPage from './pages/PitchAIPage';
import SignInPage from './pages/SignInPage';
import SignupPage from './pages/SignupPage';

function App() {
  const [currentPage, setCurrentPage] = useState('home');

  const navigateTo = (page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage navigateTo={navigateTo} />;
      case 'couples':
        return <CouplesPage navigateTo={navigateTo} />;
      case 'planner':
        return <PlannerPage navigateTo={navigateTo} />;
      case 'pitch':
        return <PitchAIPage navigateTo={navigateTo} />;
      case 'signup':
        return <SignupPage navigateTo={navigateTo} />;
      case 'signin':
        return <SignInPage navigateTo={navigateTo} />;
      default:
        return <HomePage navigateTo={navigateTo} />;
    }
  };

  return (
    <div className="bg-black font-poppins">
      <main className="relative">
        <Logo />
        <Header navigateTo={navigateTo} />
        {renderPage()}
      </main>
      {(currentPage === 'home' || currentPage === 'planner' || currentPage === 'pitch') && <Footer />}
    </div>
  );
}

export default App;