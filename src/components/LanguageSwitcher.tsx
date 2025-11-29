import { Globe } from 'lucide-react';
import { Language } from '../utils/localization.tsx';

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export function LanguageSwitcher({ currentLanguage, onLanguageChange }: LanguageSwitcherProps) {
  return (
    <div className="relative group">
      <button className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#240046]/50 border border-[#9d4edd]/20 text-[#c8b8e6] hover:bg-[#240046] hover:border-[#9d4edd]/40 transition-all">
        <Globe className="w-5 h-5" />
        <span className="uppercase">{currentLanguage}</span>
      </button>
      
      <div className="absolute right-0 mt-2 w-32 bg-[#240046] border border-[#9d4edd]/30 rounded-xl shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all">
        <button
          onClick={() => onLanguageChange('en')}
          className={`w-full px-4 py-2 text-left hover:bg-[#3c096c] transition-colors rounded-t-xl ${
            currentLanguage === 'en' ? 'text-[#9d4edd]' : 'text-[#c8b8e6]'
          }`}
        >
          English
        </button>
        <button
          onClick={() => onLanguageChange('sr')}
          className={`w-full px-4 py-2 text-left hover:bg-[#3c096c] transition-colors rounded-b-xl ${
            currentLanguage === 'sr' ? 'text-[#9d4edd]' : 'text-[#c8b8e6]'
          }`}
        >
          Srpski
        </button>
      </div>
    </div>
  );
}
