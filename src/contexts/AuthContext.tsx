import React, { createContext, useContext, useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import type { Session, User } from '@supabase/supabase-js';

type UserRole = 'admin' | 'student' | null;

export type { UserRole };

interface AuthContextType {
  session: Session | null;
  user: User | null;
  role: UserRole;
  loading: boolean;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  session: null,
  user: null,
  role: null,
  loading: true,
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [session, setSession] = useState<Session | null>(null);
  const [user, setUser] = useState<User | null>(null);
  const [role, setRole] = useState<UserRole>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    let lastCheckedUserId: string | null = null;

    const loadInitialSession = async () => {
      const { data: { session }, error } = await supabase.auth.getSession();
      if (!mounted) return;
      if (error) {
        console.error('Unable to restore auth session:', error);
        setLoading(false);
        return;
      }

      let activeSession = session;
      if (activeSession?.user) {
        const { data: userCheck, error: userErr } = await supabase.auth.getUser();
        if (userErr || !userCheck?.user) {
          const { data: refreshed, error: refreshErr } = await supabase.auth.refreshSession();
          if (refreshErr || !refreshed?.session?.user) {
            console.warn('Clearing stale/invalid auth session:', userErr?.message || refreshErr?.message);
            await supabase.auth.signOut({ scope: 'local' });
            if (!mounted) return;
            setSession(null);
            setUser(null);
            setRole(null);
            setLoading(false);
            return;
          }
          activeSession = refreshed.session;
        }
      }

      if (!mounted) return;
      setSession(activeSession);
      setUser(activeSession?.user ?? null);
      if (activeSession?.user) {
        lastCheckedUserId = activeSession.user.id;
        await fetchRole(activeSession.user);
      } else {
        setLoading(false);
      }
    };

    void loadInitialSession();

    // Listen for auth changes
    const { data: { subscription } } = supabase.auth.onAuthStateChange((event, session) => {
      setSession(session);
      setUser(session?.user ?? null);
      if (session?.user) {
        if (event === 'INITIAL_SESSION' && lastCheckedUserId === session.user.id) {
          return;
        }
        lastCheckedUserId = session.user.id;
        setLoading(true);
        // Supabase warns against making another Supabase request inside this callback.
        window.setTimeout(() => void fetchRole(session.user), 0);
      } else {
        lastCheckedUserId = null;
        setRole(null);
        setLoading(false);
      }
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  const fetchRole = async (currentUser: User) => {
    try {
      let resolvedRole: UserRole = null;
      const email = (currentUser.email || '').toLowerCase().trim();

      // 1. Direct check for known system admin email
      if (email === 'codr.sankha.contact@gmail.com' || email === 'sankhasubhraghosh7@gmail.com') {
        resolvedRole = 'admin';
      }

      // 2. Check app_metadata / user_metadata role first (zero network overhead)
      if (!resolvedRole) {
        const metadataRole = currentUser.app_metadata?.role || currentUser.user_metadata?.role;
        if (metadataRole === 'admin' || metadataRole === 'student') {
          resolvedRole = metadataRole;
        }
      }

      // 3. Fallback to RPC current_user_role only if still unresolved
      if (!resolvedRole) {
        try {
          const { data: databaseRole, error } = await supabase.rpc('current_user_role');
          if (!error && (databaseRole === 'admin' || databaseRole === 'student')) {
            resolvedRole = databaseRole;
          }
        } catch {}
      }

      // 4. Fallback to profiles table only if still unresolved
      if (!resolvedRole) {
        try {
          const { data: profile, error } = await supabase
            .from('profiles')
            .select('role')
            .eq('id', currentUser.id)
            .maybeSingle();
          if (!error && (profile?.role === 'admin' || profile?.role === 'student')) {
            resolvedRole = profile.role;
          }
        } catch {}
      }

      setRole(resolvedRole);
    } catch (error) {
      console.error('Error fetching role:', error);
      const email = (currentUser.email || '').toLowerCase().trim();
      if (email === 'codr.sankha.contact@gmail.com' || email === 'sankhasubhraghosh7@gmail.com') {
        setRole('admin');
      } else {
        const metadataRole = currentUser.app_metadata?.role || currentUser.user_metadata?.role;
        setRole(metadataRole === 'admin' || metadataRole === 'student' ? metadataRole : null);
      }
    } finally {
      setLoading(false);
    }
  };

  const signOut = async () => {
    try {
      await supabase.auth.signOut({ scope: 'local' });
    } catch (e) {
      console.warn('Sign out warning:', e);
    } finally {
      setSession(null);
      setUser(null);
      setRole(null);
      // Clean any potential cached portal auth tokens
      try {
        localStorage.removeItem('sb-anon-auth-token');
      } catch {}
    }
  };

  return (
    <AuthContext.Provider value={{ session, user, role, loading, signOut }}>
      {children}
    </AuthContext.Provider>
  );
};
