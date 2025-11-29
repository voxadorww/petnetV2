import { useEffect, useState } from 'react';
import { Star, Download, Share2, CheckCircle, Crown } from 'lucide-react';
import { api } from '../utils/api.tsx';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ShareablePetCardProps {
  shareCode: string;
}

export function ShareablePetCard({ shareCode }: ShareablePetCardProps) {
  const [profile, setProfile] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadProfile();
  }, [shareCode]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const result = await api.getProfileByShareCode(shareCode);
      if (result.profile) {
        setProfile(result.profile);
        setPosts(result.posts || []);
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.share) {
      navigator.share({
        title: `${profile.petName} on PetNet`,
        text: `Check out ${profile.petName}'s profile on PetNet!`,
        url
      });
    } else {
      navigator.clipboard.writeText(url);
      alert('Link copied to clipboard!');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#240046] to-[#3c096c] flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#9d4edd]/30 border-t-[#9d4edd] rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#240046] to-[#3c096c] flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl text-[#e8e4ff] mb-4">Pet Not Found</h1>
          <p className="text-[#c8b8e6]">This pet profile doesn't exist or has been removed.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#240046] to-[#3c096c] relative overflow-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(2px 2px at 20% 30%, rgba(199, 125, 255, 0.4), transparent),
            radial-gradient(2px 2px at 60% 70%, rgba(157, 78, 221, 0.3), transparent)
          `,
        }} />
      </div>

      <div className="fixed top-20 left-10 w-96 h-96 bg-[#9d4edd]/20 rounded-full blur-3xl animate-pulse" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-[#7209b7]/20 rounded-full blur-3xl animate-pulse" />

      {/* Content */}
      <div className="relative z-10 min-h-screen flex items-center justify-center px-4 py-12">
        <div className="max-w-4xl w-full">
          {/* Main Card */}
          <div className="bg-gradient-to-br from-[#140a2e]/90 to-[#240046]/90 backdrop-blur-lg rounded-3xl p-8 md:p-12 border border-[#9d4edd]/30 shadow-2xl shadow-[#9d4edd]/20">
            {/* Header */}
            <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
              {/* Profile Picture */}
              <div className="relative flex-shrink-0">
                <div className="w-40 h-40 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#7209b7] p-1 shadow-lg shadow-[#9d4edd]/30">
                  {profile.profilePicture ? (
                    <ImageWithFallback
                      src={profile.profilePicture}
                      alt={profile.petName}
                      className="w-full h-full rounded-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full rounded-full bg-[#240046] flex items-center justify-center">
                      <span className="text-7xl">
                        {profile.species === 'Dog' ? '🐕' : profile.species === 'Cat' ? '🐱' : '🐾'}
                      </span>
                    </div>
                  )}
                </div>

                {/* Badges Overlay */}
                {profile.badges && profile.badges.length > 0 && (
                  <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 flex gap-1">
                    {profile.badges.slice(0, 3).map((badge: any, idx: number) => (
                      <div
                        key={idx}
                        className="w-10 h-10 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#7209b7] flex items-center justify-center shadow-lg animate-pulse"
                        title={badge.name}
                      >
                        <span className="text-lg">{badge.icon}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Profile Info */}
              <div className="flex-1 text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                  <h1 className="text-4xl md:text-5xl text-[#e8e4ff]">{profile.petName}</h1>
                  {profile.role === 'verified' && (
                    <CheckCircle className="w-7 h-7 text-[#9d4edd]" title="Verified" />
                  )}
                  {['admin', 'owner', 'moderator'].includes(profile.role) && (
                    <Crown className="w-7 h-7 text-[#c77dff]" title={profile.role} />
                  )}
                </div>

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 text-[#c8b8e6] mb-4">
                  <span className="flex items-center gap-1">
                    <span className="text-2xl">{profile.species === 'Dog' ? '🐕' : profile.species === 'Cat' ? '🐱' : '🐾'}</span>
                    {profile.species}
                  </span>
                  <span>•</span>
                  <span>{profile.breed}</span>
                  <span>•</span>
                  <span>{profile.age} years old</span>
                </div>

                {profile.aboutMe && (
                  <p className="text-[#c8b8e6] mb-4 max-w-2xl">
                    {profile.aboutMe}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-[#e8e4ff]">
                  <div>
                    <span className="text-2xl">{profile.postCount || 0}</span>
                    <p className="text-sm text-[#c8b8e6]">Posts</p>
                  </div>
                  <div>
                    <span className="text-2xl">{profile.followers?.length || 0}</span>
                    <p className="text-sm text-[#c8b8e6]">Followers</p>
                  </div>
                  <div>
                    <span className="text-2xl">{profile.following?.length || 0}</span>
                    <p className="text-sm text-[#c8b8e6]">Following</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Badges Section */}
            {profile.badges && profile.badges.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl text-[#e8e4ff] mb-4 flex items-center gap-2">
                  <Star className="w-5 h-5 text-[#c77dff]" />
                  Achievements
                </h3>
                <div className="grid grid-cols-3 md:grid-cols-6 gap-4">
                  {profile.badges.map((badge: any, idx: number) => (
                    <div
                      key={idx}
                      className="p-4 bg-gradient-to-br from-[#9d4edd]/20 to-[#7209b7]/20 rounded-xl border border-[#9d4edd]/30 text-center hover:scale-105 transition-transform"
                    >
                      <div className="text-3xl mb-1">{badge.icon}</div>
                      <p className="text-xs text-[#e8e4ff]">{badge.name}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Top Posts */}
            {posts.length > 0 && (
              <div className="mb-8">
                <h3 className="text-xl text-[#e8e4ff] mb-4">Top Posts</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {posts.map((post, idx) => (
                    <div
                      key={idx}
                      className="bg-[#240046]/50 rounded-xl overflow-hidden border border-[#9d4edd]/20 hover:border-[#9d4edd]/40 transition-all"
                    >
                      {post.imageUrl && (
                        <ImageWithFallback
                          src={post.imageUrl}
                          alt="Post"
                          className="w-full h-48 object-cover"
                        />
                      )}
                      {post.content && (
                        <div className="p-4">
                          <p className="text-[#c8b8e6] line-clamp-3">{post.content}</p>
                          <div className="flex items-center gap-4 mt-3 text-sm text-[#c8b8e6]">
                            <span>❤️ {post.likes?.length || 0}</span>
                            <span>💬 {post.comments?.length || 0}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Personality Traits */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {profile.favoriteToys?.length > 0 && (
                <div className="bg-[#240046]/50 rounded-xl p-4 border border-[#9d4edd]/20">
                  <h4 className="text-[#c77dff] mb-2">Favorite Toys</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.favoriteToys.slice(0, 3).map((toy: string, idx: number) => (
                      <span key={idx} className="px-3 py-1 bg-[#140a2e] text-[#c8b8e6] rounded-full text-sm">
                        {toy}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {profile.favoriteFoods?.length > 0 && (
                <div className="bg-[#240046]/50 rounded-xl p-4 border border-[#9d4edd]/20">
                  <h4 className="text-[#c77dff] mb-2">Favorite Foods</h4>
                  <div className="flex flex-wrap gap-2">
                    {profile.favoriteFoods.slice(0, 3).map((food: string, idx: number) => (
                      <span key={idx} className="px-3 py-1 bg-[#140a2e] text-[#c8b8e6] rounded-full text-sm">
                        {food}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {profile.quirks?.length > 0 && (
                <div className="bg-[#240046]/50 rounded-xl p-4 border border-[#9d4edd]/20">
                  <h4 className="text-[#c77dff] mb-2">Quirks</h4>
                  <p className="text-[#c8b8e6] text-sm">{profile.quirks[0]}</p>
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button
                onClick={handleShare}
                className="flex-1 py-4 bg-gradient-to-r from-[#9d4edd] to-[#7209b7] text-white rounded-xl hover:shadow-lg hover:shadow-[#9d4edd]/50 transition-all flex items-center justify-center gap-2"
              >
                <Share2 className="w-5 h-5" />
                <span>Share Profile</span>
              </button>
              
              <a
                href="/"
                className="flex-1 py-4 bg-[#240046] border border-[#9d4edd]/30 text-[#e8e4ff] rounded-xl hover:bg-[#3c096c] transition-all flex items-center justify-center gap-2"
              >
                <span>Join PetNet</span>
              </a>
            </div>

            {/* PetNet Branding */}
            <div className="mt-8 text-center">
              <p className="text-[#c8b8e6] mb-2">
                Profile created on
              </p>
              <div className="text-3xl bg-gradient-to-r from-[#c77dff] to-[#9d4edd] bg-clip-text text-transparent">
                🐾 PetNet
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
