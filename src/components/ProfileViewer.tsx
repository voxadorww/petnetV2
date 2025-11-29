import { useEffect, useState } from 'react';
import { Star, UserPlus, UserCheck, Share2, Crown, CheckCircle, ArrowLeft } from 'lucide-react';
import { api } from '../utils/api.tsx';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface ProfileViewerProps {
  userId: string;
  accessToken: string;
  currentUserId: string;
  onBack: () => void;
}

export function ProfileViewer({ userId, accessToken, currentUserId, onBack }: ProfileViewerProps) {
  const [profile, setProfile] = useState<any>(null);
  const [posts, setPosts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    loadProfile();
  }, [userId]);

  const loadProfile = async () => {
    try {
      setLoading(true);
      const result = await api.getProfile(userId);
      if (result.profile) {
        setProfile(result.profile);
        setPosts(result.posts || []);
        
        // Check if current user is following this profile
        if (result.profile.followers && Array.isArray(result.profile.followers)) {
          setIsFollowing(result.profile.followers.includes(currentUserId));
        }
      }
    } catch (error) {
      console.error('Failed to load profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleFollow = async () => {
    try {
      await api.followUser(accessToken, userId);
      setIsFollowing(!isFollowing);
      loadProfile(); // Reload to get updated follower count
    } catch (error) {
      console.error('Failed to follow/unfollow:', error);
    }
  };

  const handleShare = () => {
    if (profile.shareCode) {
      const url = `${window.location.origin}#/pet/${profile.shareCode}`;
      if (navigator.share) {
        navigator.share({
          title: `${profile.petName} on PetNet`,
          text: `Check out ${profile.petName}'s profile on PetNet!`,
          url
        });
      } else {
        navigator.clipboard.writeText(url);
        alert('Profile link copied to clipboard!');
      }
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="w-16 h-16 border-4 border-[#9d4edd]/30 border-t-[#9d4edd] rounded-full animate-spin" />
      </div>
    );
  }

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-4xl text-[#e8e4ff] mb-4">Pet Not Found</h1>
          <p className="text-[#c8b8e6] mb-6">This pet profile doesn't exist.</p>
          <button
            onClick={onBack}
            className="px-6 py-3 bg-gradient-to-r from-[#9d4edd] to-[#7209b7] text-white rounded-xl hover:shadow-lg transition-all"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen px-4 py-6">
      <div className="max-w-5xl mx-auto">
        {/* Back Button */}
        <button
          onClick={onBack}
          className="mb-6 flex items-center gap-2 text-[#c77dff] hover:text-[#9d4edd] transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Feed</span>
        </button>

        {/* Profile Card */}
        <div className="bg-gradient-to-br from-[#140a2e]/90 to-[#240046]/90 backdrop-blur-lg rounded-3xl p-8 border border-[#9d4edd]/30 shadow-2xl shadow-[#9d4edd]/20 mb-6">
          {/* Header Section */}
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
            </div>

            {/* Profile Info */}
            <div className="flex-1 text-center md:text-left">
              <div className="flex items-center justify-center md:justify-start gap-3 mb-3">
                <h1 className="text-4xl text-[#e8e4ff]">{profile.petName}</h1>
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

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-6 text-[#e8e4ff] mb-6">
                <div>
                  <span className="text-2xl">{posts.length || 0}</span>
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

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 justify-center md:justify-start">
                <button
                  onClick={handleFollow}
                  className={`px-6 py-3 rounded-xl transition-all flex items-center gap-2 ${
                    isFollowing
                      ? 'bg-[#240046] border border-[#9d4edd]/30 text-[#e8e4ff] hover:bg-[#3c096c]'
                      : 'bg-gradient-to-r from-[#9d4edd] to-[#7209b7] text-white hover:shadow-lg hover:shadow-[#9d4edd]/50'
                  }`}
                >
                  {isFollowing ? (
                    <>
                      <UserCheck className="w-5 h-5" />
                      <span>Following</span>
                    </>
                  ) : (
                    <>
                      <UserPlus className="w-5 h-5" />
                      <span>Follow</span>
                    </>
                  )}
                </button>

                <button
                  onClick={handleShare}
                  className="px-6 py-3 bg-[#240046] border border-[#9d4edd]/30 text-[#e8e4ff] rounded-xl hover:bg-[#3c096c] transition-all flex items-center gap-2"
                >
                  <Share2 className="w-5 h-5" />
                  <span>Share</span>
                </button>
              </div>
            </div>
          </div>

          {/* Badges */}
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
        </div>

        {/* Posts Grid */}
        <div className="mb-6">
          <h2 className="text-2xl text-[#e8e4ff] mb-4">Posts</h2>
          {posts.length === 0 ? (
            <div className="text-center py-12 bg-gradient-to-br from-[#140a2e]/90 to-[#240046]/90 backdrop-blur-lg rounded-3xl border border-[#9d4edd]/30">
              <p className="text-[#c8b8e6]">No posts yet</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {posts.map((post) => (
                <div
                  key={post.id}
                  className="bg-gradient-to-br from-[#140a2e]/90 to-[#240046]/90 backdrop-blur-lg rounded-2xl border border-[#9d4edd]/20 overflow-hidden hover:border-[#9d4edd]/40 transition-all"
                >
                  {post.imageUrl && (
                    <ImageWithFallback
                      src={post.imageUrl}
                      alt="Post"
                      className="w-full h-64 object-cover"
                    />
                  )}
                  {post.content && (
                    <div className="p-4">
                      <p className="text-[#c8b8e6] mb-3">{post.content}</p>
                      <div className="flex items-center gap-4 text-sm text-[#c8b8e6]">
                        <span>❤️ {post.likes?.length || 0}</span>
                        <span>💬 {post.comments?.length || 0}</span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
