// Language detection and localization utilities

export type Language = 'en' | 'sr';

const translations = {
  en: {
    // Landing Page
    landingTitle: 'PetNet',
    landingTagline: 'The Social Network Made for Your Furry Friends',
    landingSubtitle: 'Where pets post, play, and make friends! Share adorable moments, join contests, earn badges, and connect with pet lovers worldwide.',
    getStarted: 'Get Started Free',
    watchDemo: 'Watch Demo',
    everythingYourPet: 'Everything Your Pet Needs',
    completeExperience: 'A complete social experience designed for the pet community',
    howItWorks: 'How It Works',
    getStartedMinutes: 'Get started in minutes!',
    readyToJoin: 'Ready to Join the Pack?',
    joinThousands: 'Join thousands of pets already having fun on PetNet. It\'s free, fun, and made just for your furry friend!',
    createProfile: 'Create Your Pet\'s Profile Now',
    
    // Features
    shareConnect: 'Share & Connect',
    shareConnectDesc: 'Post photos, videos, and stories from your pet\'s perspective. Connect with pet parents worldwide!',
    followFriends: 'Follow Friends',
    followFriendsDesc: 'Follow other adorable pets, react with paws and tail wags, and build your furry friend network.',
    winContests: 'Win Contests',
    winContestsDesc: 'Participate in fun challenges like "Funniest Nap" or "Best Zoomies" and earn badges!',
    collectBadges: 'Collect Badges',
    collectBadgesDesc: 'Unlock achievements and show off holographic badges on your pet\'s profile.',
    
    // Steps
    createProfileStep: 'Create Profile',
    createProfileStepDesc: 'Sign up and create your pet\'s profile with photos and personality',
    shareConnectStep: 'Share & Connect',
    shareConnectStepDesc: 'Post adorable moments and follow other amazing pets',
    winCollectStep: 'Win & Collect',
    winCollectStepDesc: 'Join contests, earn badges, and become a top pet!',
    
    // Stats
    happyPets: 'Happy Pets',
    postsShared: 'Posts Shared',
    contestsWon: 'Contests Won',
    badgesEarned: 'Badges Earned',
    
    // Auth
    signUp: 'Sign Up',
    login: 'Login',
    logout: 'Logout',
    email: 'Email',
    password: 'Password',
    petName: 'Pet Name',
    species: 'Species',
    breed: 'Breed',
    age: 'Age',
    
    // Navigation
    feed: 'Feed',
    profile: 'Profile',
    friends: 'Friends',
    contests: 'Contests',
    admin: 'Admin',
    
    // Common
    free: '100% Free',
    noCreditCard: 'No Credit Card',
    petApproved: 'Pet Approved',
    about: 'About',
    privacy: 'Privacy',
    terms: 'Terms',
    contact: 'Contact',
    madewith: 'Made with ❤️ for pets everywhere.',
    
    // Profile
    posts: 'Posts',
    followers: 'Followers',
    following: 'Following',
    achievements: 'Achievements',
    topPosts: 'Top Posts',
    shareProfile: 'Share Profile',
    joinPetNet: 'Join PetNet',
    profileCreatedOn: 'Profile created on',
    
    // Misc
    petNotFound: 'Pet Not Found',
    petNotFoundDesc: 'This pet profile doesn\'t exist or has been removed.',
  },
  sr: {
    // Landing Page
    landingTitle: 'PetNet',
    landingTagline: 'Društvena Mreža Napravljena za Vaše Krznene Prijatelje',
    landingSubtitle: 'Gde ljubimci objavljuju, igraju se i sklapaju prijateljstva! Podelite slatke trenutke, pridružite se takmičenjima, osvajajte bedževe i povežite se sa ljubiteljima ljubimaca širom sveta.',
    getStarted: 'Počnite Besplatno',
    watchDemo: 'Pogledajte Demo',
    everythingYourPet: 'Sve Što Vašem Ljubimcu Treba',
    completeExperience: 'Kompletno društveno iskustvo dizajnirano za zajednicu ljubimaca',
    howItWorks: 'Kako Funkcioniše',
    getStartedMinutes: 'Počnite za nekoliko minuta!',
    readyToJoin: 'Spremni Da Se Pridružite Čoporu?',
    joinThousands: 'Pridružite se hiljadama ljubimaca koji se već zabavljaju na PetNet-u. Besplatno je, zabavno i napravljeno samo za vašeg krznenog prijatelja!',
    createProfile: 'Napravite Profil Vašeg Ljubimca Sada',
    
    // Features
    shareConnect: 'Delite & Povezujte Se',
    shareConnectDesc: 'Objavljujte fotografije, video snimke i priče iz perspektive vašeg ljubimca. Povežite se sa vlasnicima ljubimaca širom sveta!',
    followFriends: 'Pratite Prijatelje',
    followFriendsDesc: 'Pratite druge slatke ljubimce, reagujte šapicama i махањем репа, i izgradite svoju mrežu krznenih prijatelja.',
    winContests: 'Osvajajte Takmičenja',
    winContestsDesc: 'Učestvujte u zabavnim izazovima kao što su "Najsmešniji Dremež" ili "Najbolji Zumis" i osvajajte bedževe!',
    collectBadges: 'Sakupljajte Bedževe',
    collectBadgesDesc: 'Otključajte postignuća i pokažite holografske bedževe na profilu vašeg ljubimca.',
    
    // Steps
    createProfileStep: 'Napravite Profil',
    createProfileStepDesc: 'Registrujte se i napravite profil vašeg ljubimca sa fotografijama i ličnošću',
    shareConnectStep: 'Delite & Povezujte Se',
    shareConnectStepDesc: 'Objavljujte slatke trenutke i pratite druge neverovatne ljubimce',
    winCollectStep: 'Osvajajte & Sakupljajte',
    winCollectStepDesc: 'Pridružite se takmičenjima, osvajajte bedževe i postanite vrhunski ljubimac!',
    
    // Stats
    happyPets: 'Srećnih Ljubimaca',
    postsShared: 'Podeljenih Objava',
    contestsWon: 'Osvojenih Takmičenja',
    badgesEarned: 'Osvojenih Bedževa',
    
    // Auth
    signUp: 'Registracija',
    login: 'Prijava',
    logout: 'Odjava',
    email: 'Email',
    password: 'Lozinka',
    petName: 'Ime Ljubimca',
    species: 'Vrsta',
    breed: 'Rasa',
    age: 'Godine',
    
    // Navigation
    feed: 'Feed',
    profile: 'Profil',
    friends: 'Prijatelji',
    contests: 'Takmičenja',
    admin: 'Admin',
    
    // Common
    free: '100% Besplatno',
    noCreditCard: 'Bez Kreditne Kartice',
    petApproved: 'Odobreno od Ljubimaca',
    about: 'O Nama',
    privacy: 'Privatnost',
    terms: 'Uslovi',
    contact: 'Kontakt',
    madewith: 'Napravljeno sa ❤️ za ljubimce širom sveta.',
    
    // Profile
    posts: 'Objave',
    followers: 'Pratioci',
    following: 'Praćenja',
    achievements: 'Postignuća',
    topPosts: 'Vrhunske Objave',
    shareProfile: 'Podeli Profil',
    joinPetNet: 'Pridruži Se PetNet-u',
    profileCreatedOn: 'Profil napravljen na',
    
    // Misc
    petNotFound: 'Ljubimac Nije Pronađen',
    petNotFoundDesc: 'Ovaj profil ljubimca ne postoji ili je uklonjen.',
  }
};

// Detect language based on IP geolocation
export async function detectLanguage(): Promise<Language> {
  try {
    // Try to get location from ipapi.co
    const response = await fetch('https://ipapi.co/json/');
    const data = await response.json();
    
    // Check if user is from Balkan region
    const balkanCountries = ['RS', 'ME', 'BA', 'HR', 'XK']; // Serbia, Montenegro, Bosnia, Croatia, Kosovo
    
    if (balkanCountries.includes(data.country_code)) {
      return 'sr';
    }
  } catch (error) {
    console.error('Failed to detect location:', error);
  }
  
  // Default to English
  return 'en';
}

// Get stored language preference
export function getStoredLanguage(): Language | null {
  try {
    const stored = localStorage.getItem('petnet_language');
    return stored as Language | null;
  } catch {
    return null;
  }
}

// Store language preference
export function setStoredLanguage(lang: Language) {
  try {
    localStorage.setItem('petnet_language', lang);
  } catch (error) {
    console.error('Failed to store language:', error);
  }
}

// Get translation
export function t(key: keyof typeof translations.en, lang: Language): string {
  return translations[lang][key] || translations.en[key];
}

export { translations };
