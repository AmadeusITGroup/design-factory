import { useEffect, useRef, type ReactNode } from 'react';
import { Links, Meta, Outlet, Scripts, useLocation, useNavigate, useNavigation } from 'react-router';
import './styles.scss';

declare global {
  interface Window {
    __e2eWhenStable?: () => Promise<void>;
    __e2eNavigate?: (url: string) => Promise<boolean>;
  }
}

export function Layout({ children }: { children: ReactNode }) {
  const { search } = useLocation();
  const params = new URLSearchParams(search);
  return (
    <html
      lang="en"
      data-df-theme={params.get('theme') === 'dark' ? 'dark' : 'light'}
      dir={params.get('rtl') === '1' ? 'rtl' : 'ltr'}
    >
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <title>TestApp</title>
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  const location = useLocation();
  const navigation = useNavigation();
  const navigate = useNavigate();
  const waiters = useRef<(() => void)[]>([]);

  useEffect(() => {
    const nextFrame = () => new Promise<void>((resolve) => requestAnimationFrame(() => resolve()));
    window.__e2eWhenStable = async () => {
      if (navigation.state !== 'idle') {
        await new Promise<void>((resolve) => waiters.current.push(resolve));
      }
      await nextFrame();
    };
    window.__e2eNavigate = async (url) => {
      await navigate(url);
      return true;
    };
    if (navigation.state === 'idle') {
      waiters.current.splice(0).forEach((resolve) => resolve());
    }
    return () => {
      delete window.__e2eWhenStable;
      delete window.__e2eNavigate;
    };
  }, [location.key, navigation.state, navigate]);

  return <Outlet />;
}
