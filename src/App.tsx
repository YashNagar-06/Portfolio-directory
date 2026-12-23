/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { AppRoute, Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { DirectoryView } from './components/DirectoryView';

function getRouteFromHash(): AppRoute {
  if (typeof window === 'undefined') return 'home';
  return window.location.hash === '#/directory' ? 'directory' : 'home';
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(getRouteFromHash);

  useEffect(() => {
    const handleHashChange = () => {
      setRoute(getRouteFromHash());
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (nextRoute: AppRoute) => {
    setRoute(nextRoute);
    const nextHash = nextRoute === 'directory' ? '#/directory' : '#/';
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  };

  return (
    <div className="min-h-screen flex flex-col cyber-grid">
      <Header route={route} onNavigate={handleNavigate} />

      {route === 'home' ? (
        <HomeView onEnterDirectory={() => handleNavigate('directory')} />
      ) : (
        <DirectoryView />
      )}

      <Footer />
    </div>
  );
}
