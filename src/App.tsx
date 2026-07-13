import React from 'react';
import { RouterProvider, useRouter } from './router';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Page components
import Home from './pages/Home';
import Courses from './pages/Courses';
import About from './pages/About';
import Projects from './pages/Projects';
import Blog from './pages/Blog';
import Contact from './pages/Contact';
import Apply from './pages/Apply';
import Login from './pages/Login';
import PrivacyPolicy from './pages/PrivacyPolicy';
import TermsOfService from './pages/TermsOfService';

function MainAppContent() {
  const { path } = useRouter();

  // Route resolver rendering corresponding page structures with independent states
  const renderActivePage = () => {
    switch (path) {
      case '/':
        return <Home />;
      case '/courses':
        return <Courses />;
      case '/about':
        return <About />;
      case '/projects':
        return <Projects />;
      case '/blog':
        return <Blog />;
      case '/contact':
        return <Contact />;
      case '/apply':
        return <Apply />;
      case '/login':
        return <Login />;
      case '/privacy':
        return <PrivacyPolicy />;
      case '/terms':
        return <TermsOfService />;
      default:
        // Graceful fallback to Home for any invalid route pathnames
        return <Home />;
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Sticky top navigation bar */}
      <Navbar />
      
      {/* Main Page Canvas with independent layout and state */}
      <main className="flex-1">
        {renderActivePage()}
      </main>

      {/* Structured informational footer */}
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <RouterProvider>
      <MainAppContent />
    </RouterProvider>
  );
}
