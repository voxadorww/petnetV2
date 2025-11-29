import { useState, useEffect } from 'react';
import { createClient } from './utils/supabase/client.tsx';
import { api } from './utils/api.tsx';
import { AuthForm } from './components/AuthForm.tsx';
import { Header } from './components/Header.tsx';
import { Feed } from './components/Feed.tsx';
import { Profile } from './components/Profile.tsx';
import { Friends } from './components/Friends.tsx';
import { Contests } from './components/Contests.tsx';
import { AdminPanel } from './components/AdminPanel.tsx';
import { LandingPage } from './components/LandingPage.tsx';
import { ShareablePetCard } from './components/ShareablePetCard.tsx';
import { ProfileViewer } from './components/ProfileViewer.tsx';
import { detectLanguage, getStoredLanguage, setStoredLanguage, Language } from './utils/localization.tsx';

export default function App() {
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<any>(null);
  const [currentView, setCurrentView] = useState<'feed' | 'profile' | 'friends' | 'contests' | 'admin'>('feed');
  const [loading, setLoading] = useState(true);
  const [showAuth, setShowAuth] = useState(false);
  const [language, setLanguage] = useState<Language>('en');
  const [route, setRoute] = useState<{ type: 'app' | 'share', shareCode?: string }>({ type: 'app' });
  const [viewingProfileId, setViewingProfileId] = useState<string | null>(null);

  const supabase = createClient();

  useEffect(() => {
    initializeApp();
  }, []);

  useEffect(() => {
    if (userId) {
      loadProfile();
    }
  }, [userId]);

  useEffect(() => {
    // Handle routing from URL
    handleRouting();
    
    // Listen for hash changes
    const handleHashChange = () => handleRouting();
    window.addEventListener('hashchange', handleHashChange);
    
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const initializeApp = async () => {
    // Check for stored language preference or detect
    const storedLang = getStoredLanguage();
    if (storedLang) {
      setLanguage(storedLang);
    } else {
      const detectedLang = await detectLanguage();
      setLanguage(detectedLang);
      setStoredLanguage(detectedLang);
    }
    
    // Check session
    await checkSession();
  };

  const handleRouting = () => {
    const hash = window.location.hash.slice(1); // Remove #
    
    if (hash.startsWith('/pet/')) {
      const shareCode = hash.replace('/pet/', '');
      setRoute({ type: 'share', shareCode });
    } else {
      setRoute({ type: 'app' });
    }
  };

  const changeLanguage = (newLang: Language) => {
    setLanguage(newLang);
    setStoredLanguage(newLang);
  };

  const checkSession = async () => {
    try {
      const { data: { session } } = await supabase.auth.getSession();
      if (session) {
        setAccessToken(session.access_token);
        setUserId(session.user.id);
      }
    } catch (error) {
      console.error('Session check error:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadProfile = async () => {
    if (!userId) return;
    
    try {
      const result = await api.getProfile(userId);
      if (result.profile) {
        setProfile(result.profile);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    }
  };

  const handleAuthSuccess = (token: string, id: string) => {
    setAccessToken(token);
    setUserId(id);
  };

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut();
      setAccessToken(null);
      setUserId(null);
      setProfile(null);
      setCurrentView('feed');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  // Handle shareable pet card view
  if (route.type === 'share' && route.shareCode) {
    return <ShareablePetCard shareCode={route.shareCode} />;
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#240046] to-[#3c096c] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#9d4edd]/30 border-t-[#9d4edd] rounded-full animate-spin" />
      </div>
    );
  }

  // Show landing page if not logged in and not on auth form
  if (!accessToken || !userId) {
    if (showAuth) {
      return (
        <AuthForm 
          onAuthSuccess={handleAuthSuccess} 
          onBack={() => setShowAuth(false)}
        />
      );
    }
    
    return (
      <LandingPage 
        onGetStarted={() => setShowAuth(true)}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#240046] to-[#3c096c] relative overflow-hidden">
      {/* Animated Background Stars */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(2px 2px at 20% 30%, rgba(199, 125, 255, 0.4), transparent),
            radial-gradient(2px 2px at 60% 70%, rgba(157, 78, 221, 0.3), transparent),
            radial-gradient(1px 1px at 50% 50%, rgba(199, 125, 255, 0.2), transparent),
            radial-gradient(1px 1px at 80% 10%, rgba(157, 78, 221, 0.3), transparent),
            radial-gradient(2px 2px at 90% 60%, rgba(199, 125, 255, 0.2), transparent),
            radial-gradient(1px 1px at 33% 85%, rgba(157, 78, 221, 0.2), transparent),
            radial-gradient(1px 1px at 15% 70%, rgba(199, 125, 255, 0.3), transparent)
          `,
          backgroundSize: '200% 200%',
          backgroundPosition: '50% 50%',
        }} />
      </div>

      {/* Glowing Orbs */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-[#9d4edd]/20 rounded-full blur-3xl animate-pulse" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-[#7209b7]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10">
        <Header
          currentView={currentView}
          onViewChange={setCurrentView}
          accessToken={accessToken}
          isAdmin={profile?.isAdmin || false}
          onLogout={handleLogout}
          language={language}
          onLanguageChange={changeLanguage}
        />

        <main>
          {viewingProfileId ? (
            <ProfileViewer
              userId={viewingProfileId}
              accessToken={accessToken}
              currentUserId={userId}
              onBack={() => setViewingProfileId(null)}
            />
          ) : (
            <>
              {currentView === 'feed' && (
                <Feed 
                  accessToken={accessToken} 
                  userId={userId}
                  onViewProfile={(id) => setViewingProfileId(id)}
                />
              )}

              {currentView === 'profile' && (
                <Profile userId={userId} accessToken={accessToken} />
              )}

              {currentView === 'friends' && (
                <Friends 
                  userId={userId} 
                  accessToken={accessToken}
                  onViewProfile={(id) => setViewingProfileId(id)}
                />
              )}

              {currentView === 'contests' && (
                <Contests accessToken={accessToken} isAdmin={profile?.isAdmin || false} />
              )}

              {currentView === 'admin' && profile?.isAdmin && (
                <AdminPanel accessToken={accessToken} />
              )}
            </>
          )}
        </main>
      </div>
    </div>
  );
}
