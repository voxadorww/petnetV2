import { Star, Heart, Trophy, Users, Sparkles, ArrowRight, CheckCircle } from 'lucide-react';

interface LandingPageProps {
  onGetStarted: () => void;
}

export function LandingPage({ onGetStarted }: LandingPageProps) {
  const features = [
    {
      icon: <Heart className="w-8 h-8" />,
      title: 'Share & Connect',
      description: 'Post photos, videos, and stories from your pet\'s perspective. Connect with pet parents worldwide!'
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: 'Follow Friends',
      description: 'Follow other adorable pets, react with paws and tail wags, and build your furry friend network.'
    },
    {
      icon: <Trophy className="w-8 h-8" />,
      title: 'Win Contests',
      description: 'Participate in fun challenges like "Funniest Nap" or "Best Zoomies" and earn badges!'
    },
    {
      icon: <Sparkles className="w-8 h-8" />,
      title: 'Collect Badges',
      description: 'Unlock achievements and show off holographic badges on your pet\'s profile.'
    }
  ];

  const testimonials = [
    {
      pet: 'Bella the Golden Retriever',
      quote: 'Woof! I made so many friends and won the "Best Smile" contest! 🏆',
      image: 'https://images.unsplash.com/photo-1662600405336-cb1682222347?w=100&h=100&fit=crop'
    },
    {
      pet: 'Whiskers the Cat',
      quote: 'Meow! Finally, a social network that understands my need for attention. 😸',
      image: 'https://images.unsplash.com/photo-1723115891740-8adcc7e16436?w=100&h=100&fit=crop'
    },
    {
      pet: 'Max the Husky',
      quote: 'My humans love sharing my zoomies here! Got verified too! ✨',
      image: 'https://images.unsplash.com/photo-1588977827076-b4db84d29151?w=100&h=100&fit=crop'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0a0118] via-[#240046] to-[#3c096c] relative overflow-hidden">
      {/* Animated Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `
            radial-gradient(2px 2px at 20% 30%, rgba(199, 125, 255, 0.4), transparent),
            radial-gradient(2px 2px at 60% 70%, rgba(157, 78, 221, 0.3), transparent),
            radial-gradient(1px 1px at 50% 50%, rgba(199, 125, 255, 0.2), transparent),
            radial-gradient(1px 1px at 80% 10%, rgba(157, 78, 221, 0.3), transparent)
          `,
        }} />
      </div>

      {/* Glowing Orbs */}
      <div className="fixed top-20 left-10 w-96 h-96 bg-[#9d4edd]/20 rounded-full blur-3xl animate-pulse" />
      <div className="fixed bottom-20 right-10 w-96 h-96 bg-[#7209b7]/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Content */}
      <div className="relative z-10">
        {/* Hero Section */}
        <section className="min-h-screen flex items-center justify-center px-4 py-20">
          <div className="max-w-6xl mx-auto text-center">
            {/* Logo */}
            <div className="mb-8 animate-bounce">
              <h1 className="text-7xl md:text-8xl mb-4 bg-gradient-to-r from-[#c77dff] via-[#9d4edd] to-[#7209b7] bg-clip-text text-transparent">
                🐾 PetNet
              </h1>
            </div>

            {/* Tagline */}
            <h2 className="text-3xl md:text-5xl text-[#e8e4ff] mb-6 max-w-3xl mx-auto">
              The Social Network Made for{' '}
              <span className="bg-gradient-to-r from-[#c77dff] to-[#9d4edd] bg-clip-text text-transparent">
                Your Furry Friends
              </span>
            </h2>

            <p className="text-xl text-[#c8b8e6] mb-12 max-w-2xl mx-auto">
              Where pets post, play, and make friends! Share adorable moments, join contests, earn badges, and connect with pet lovers worldwide.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16">
              <button
                onClick={onGetStarted}
                className="px-8 py-4 bg-gradient-to-r from-[#9d4edd] to-[#7209b7] text-white rounded-2xl hover:shadow-2xl hover:shadow-[#9d4edd]/50 transition-all flex items-center justify-center gap-2 group"
              >
                <span className="text-lg">Get Started Free</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 bg-[#240046]/80 backdrop-blur-sm border border-[#9d4edd]/30 text-[#e8e4ff] rounded-2xl hover:bg-[#240046] transition-all">
                <span className="text-lg">Watch Demo</span>
              </button>
            </div>

            {/* Hero Image/Illustration */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
              {testimonials.map((testimonial, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-[#140a2e]/80 to-[#240046]/80 backdrop-blur-sm rounded-2xl p-6 border border-[#9d4edd]/20 hover:border-[#9d4edd]/40 transition-all transform hover:scale-105"
                >
                  <div className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-[#9d4edd] to-[#7209b7] p-1">
                    <img
                      src={testimonial.image}
                      alt={testimonial.pet}
                      className="w-full h-full rounded-full object-cover"
                    />
                  </div>
                  <p className="text-[#c8b8e6] mb-2 italic">"{testimonial.quote}"</p>
                  <p className="text-[#9d4edd]">- {testimonial.pet}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="py-20 px-4 bg-gradient-to-b from-transparent to-[#0a0118]/50">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl text-[#e8e4ff] mb-4">
                Everything Your Pet Needs
              </h2>
              <p className="text-xl text-[#c8b8e6] max-w-2xl mx-auto">
                A complete social experience designed for the pet community
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {features.map((feature, idx) => (
                <div
                  key={idx}
                  className="bg-gradient-to-br from-[#140a2e]/80 to-[#240046]/80 backdrop-blur-sm rounded-2xl p-8 border border-[#9d4edd]/20 hover:border-[#9d4edd]/40 transition-all group"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-[#9d4edd]/20 to-[#7209b7]/20 rounded-2xl flex items-center justify-center mb-6 text-[#c77dff] group-hover:scale-110 transition-transform">
                    {feature.icon}
                  </div>
                  <h3 className="text-xl text-[#e8e4ff] mb-3">{feature.title}</h3>
                  <p className="text-[#c8b8e6]">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto">
            <div className="bg-gradient-to-br from-[#140a2e]/80 to-[#240046]/80 backdrop-blur-sm rounded-3xl p-12 border border-[#9d4edd]/20">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                <div>
                  <div className="text-4xl md:text-5xl text-[#c77dff] mb-2">1K+</div>
                  <div className="text-[#c8b8e6]">Happy Pets</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl text-[#c77dff] mb-2">10K+</div>
                  <div className="text-[#c8b8e6]">Posts Shared</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl text-[#c77dff] mb-2">50+</div>
                  <div className="text-[#c8b8e6]">Contests Won</div>
                </div>
                <div>
                  <div className="text-4xl md:text-5xl text-[#c77dff] mb-2">100+</div>
                  <div className="text-[#c8b8e6]">Badges Earned</div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* How It Works */}
        <section className="py-20 px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl text-[#e8e4ff] mb-4">
                How It Works
              </h2>
              <p className="text-xl text-[#c8b8e6]">
                Get started in minutes!
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                { step: '1', title: 'Create Profile', desc: 'Sign up and create your pet\'s profile with photos and personality' },
                { step: '2', title: 'Share & Connect', desc: 'Post adorable moments and follow other amazing pets' },
                { step: '3', title: 'Win & Collect', desc: 'Join contests, earn badges, and become a top pet!' }
              ].map((item, idx) => (
                <div key={idx} className="relative">
                  <div className="bg-gradient-to-br from-[#140a2e]/80 to-[#240046]/80 backdrop-blur-sm rounded-2xl p-8 border border-[#9d4edd]/20 hover:border-[#9d4edd]/40 transition-all">
                    <div className="w-16 h-16 bg-gradient-to-br from-[#9d4edd] to-[#7209b7] rounded-full flex items-center justify-center text-2xl text-white mb-6">
                      {item.step}
                    </div>
                    <h3 className="text-2xl text-[#e8e4ff] mb-3">{item.title}</h3>
                    <p className="text-[#c8b8e6]">{item.desc}</p>
                  </div>
                  {idx < 2 && (
                    <div className="hidden md:block absolute top-1/2 -right-4 text-[#9d4edd] text-4xl">
                      →
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA */}
        <section className="py-20 px-4">
          <div className="max-w-4xl mx-auto text-center">
            <div className="bg-gradient-to-br from-[#9d4edd]/20 to-[#7209b7]/20 backdrop-blur-sm rounded-3xl p-12 border border-[#9d4edd]/30">
              <h2 className="text-4xl md:text-5xl text-[#e8e4ff] mb-6">
                Ready to Join the Pack?
              </h2>
              <p className="text-xl text-[#c8b8e6] mb-8 max-w-2xl mx-auto">
                Join thousands of pets already having fun on PetNet. It's free, fun, and made just for your furry friend!
              </p>
              <button
                onClick={onGetStarted}
                className="px-10 py-5 bg-gradient-to-r from-[#9d4edd] to-[#7209b7] text-white rounded-2xl hover:shadow-2xl hover:shadow-[#9d4edd]/50 transition-all text-xl"
              >
                Create Your Pet's Profile Now
              </button>
              
              <div className="mt-8 flex items-center justify-center gap-6 text-[#c8b8e6]">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#9d4edd]" />
                  <span>100% Free</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#9d4edd]" />
                  <span>No Credit Card</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-[#9d4edd]" />
                  <span>Pet Approved</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="py-12 px-4 border-t border-[#9d4edd]/20">
          <div className="max-w-6xl mx-auto text-center text-[#c8b8e6]">
            <p className="mb-4">© 2025 PetNet. Made with ❤️ for pets everywhere.</p>
            <div className="flex items-center justify-center gap-6">
              <a href="#" className="hover:text-[#9d4edd] transition-colors">About</a>
              <a href="#" className="hover:text-[#9d4edd] transition-colors">Privacy</a>
              <a href="#" className="hover:text-[#9d4edd] transition-colors">Terms</a>
              <a href="#" className="hover:text-[#9d4edd] transition-colors">Contact</a>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
}
