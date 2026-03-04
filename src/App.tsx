import { RouterProvider } from 'react-router-dom';
import { router } from './routes/route';
import { supabase } from './lib/supabase';
import { useAuthStore } from './stores/authStore';
import { useEffect } from 'react';
import { ToastProvider } from '@heroui/react';
import ScrollToTopButton from './components/ScrollToTopButton';

export default function App() {
  const { setSession, setUser, setIsInitialized } = useAuthStore();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      setSession(session);
      setUser(session?.user ?? null);
      setIsInitialized(true);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
    });

    return () => subscription.unsubscribe();
  }, []);
  return (
    <div>
      <RouterProvider router={router} />
        <ToastProvider 
          toastProps={{
            radius: "full",
            color: "primary",
            variant: "flat",
            timeout: 1000,
            hideIcon: true,
            classNames: {
              closeButton: "opacity-100 absolute right-4 top-1/2 -translate-y-1/2",
            },
          }} 
        />
        <ScrollToTopButton />
    </div>
  );
}
