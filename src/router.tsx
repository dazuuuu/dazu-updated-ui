import React, { createContext, useContext, useState, useEffect } from 'react';

type Route = '/' | '/courses' | '/about' | '/projects' | '/blog' | '/contact' | '/apply' | '/login' | '/privacy' | '/terms';

interface RouterContextType {
  path: string;
  navigate: (to: Route | string) => void;
}

const RouterContext = createContext<RouterContextType | undefined>(undefined);

export function RouterProvider({ children }: { children: React.ReactNode }) {
  // Get initial path and normalize it by stripping query parameters, trailing slashes, and hashes
  const getInitialPath = (): string => {
    let rawPath = '/';
    const hash = window.location.hash;
    
    if (hash) {
      if (hash.startsWith('#/')) {
        rawPath = hash.slice(1);
      } else if (hash.startsWith('#')) {
        rawPath = '/' + hash.slice(1);
      }
    } else {
      rawPath = window.location.pathname || '/';
    }

    // Strip query parameters
    let cleanPath = rawPath.split('?')[0];

    // Strip hash if still present
    cleanPath = cleanPath.split('#')[0];

    // Normalize trailing slash (e.g. /courses/ -> /courses)
    if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
      cleanPath = cleanPath.slice(0, -1);
    }

    // Ensure it has a leading slash
    if (!cleanPath.startsWith('/')) {
      cleanPath = '/' + cleanPath;
    }

    return cleanPath;
  };

  const [path, setPath] = useState<string>(getInitialPath());

  useEffect(() => {
    const handleLocationChange = () => {
      setPath(getInitialPath());
      // Smooth scroll to top when changing routes
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    window.addEventListener('popstate', handleLocationChange);
    window.addEventListener('hashchange', handleLocationChange);

    return () => {
      window.removeEventListener('popstate', handleLocationChange);
      window.removeEventListener('hashchange', handleLocationChange);
    };
  }, []);

  const navigate = (to: Route | string) => {
    // We update both history API and hash for full robustness in iframe containers
    if (to.startsWith('/')) {
      // Normalize internal path state to prevent broken switch-case matches
      let cleanTo = to.split('?')[0].split('#')[0];
      if (cleanTo.length > 1 && cleanTo.endsWith('/')) {
        cleanTo = cleanTo.slice(0, -1);
      }
      if (!cleanTo.startsWith('/')) {
        cleanTo = '/' + cleanTo;
      }

      window.history.pushState(null, '', to);
      window.location.hash = '#' + to;
      setPath(cleanTo);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}

export function useRouter() {
  const context = useContext(RouterContext);
  if (!context) {
    throw new Error('useRouter must be used within a RouterProvider');
  }
  return context;
}

interface LinkProps {
  to: Route | string;
  children: React.ReactNode;
  className?: string;
  id?: string;
  key?: string | number;
}

export function Link({ to, children, className, id }: LinkProps) {
  const { navigate, path } = useRouter();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    navigate(to);
  };

  const isActive = path === to;

  return (
    <a
      href={to}
      id={id}
      onClick={handleClick}
      className={`${className || ''} ${isActive ? 'text-green-600 font-semibold' : ''}`}
    >
      {children}
    </a>
  );
}
