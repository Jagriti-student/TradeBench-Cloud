import { useState, useEffect, useCallback, createContext, useContext } from 'react';
import type { ReactNode } from 'react';

interface RouterContextType {
  path: string;
  navigate: (path: string) => void;
}

const RouterContext = createContext<RouterContextType>({ path: '/', navigate: () => {} });

export function useRouter() {
  return useContext(RouterContext);
}

export function useRouterPath() {
  return useContext(RouterContext).path;
}

export function useNavigate() {
  return useContext(RouterContext).navigate;
}

export function Link({ to, children, className, end }: { to: string; children: ReactNode; className?: string; end?: boolean }) {
  const { path, navigate } = useRouter();
  const isActive = end ? path === to : path.startsWith(to);

  const handleClick = (e: React.MouseEvent) => {
    e.preventDefault();
    navigate(to);
  };

  return (
    <a href={to} onClick={handleClick} className={`${className || ''} ${isActive ? 'active' : ''}`}>
      {children}
    </a>
  );
}

interface RouteProps {
  path: string;
  end?: boolean;
  children: ReactNode;
}

export function Route({ path, end, children }: RouteProps) {
  const { path: currentPath } = useRouter();
  const match = end ? currentPath === path : currentPath.startsWith(path);
  return match ? <>{children}</> : null;
}

export function Router({ children }: { children: ReactNode }) {
  const [path, setPath] = useState(window.location.hash.slice(1) || '/');

  useEffect(() => {
    const handler = () => {
      setPath(window.location.hash.slice(1) || '/');
    };
    window.addEventListener('hashchange', handler);
    return () => window.removeEventListener('hashchange', handler);
  }, []);

  const navigate = useCallback((newPath: string) => {
    window.location.hash = newPath;
    setPath(newPath);
  }, []);

  return (
    <RouterContext.Provider value={{ path, navigate }}>
      {children}
    </RouterContext.Provider>
  );
}
