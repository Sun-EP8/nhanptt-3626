import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Navbar, NavbarBrand, NavbarContent, NavbarItem, Input, Avatar, Dropdown, DropdownTrigger, DropdownMenu, DropdownItem, Button } from '@heroui/react';
import { GlobeIcon } from 'lucide-react';
import { useLanguageStore } from '../stores/languageStore';
import { supabase } from '../lib/supabase';
import { useNavigate, Link } from 'react-router-dom';
import { useAuthStore } from '../stores/authStore';

const Header: React.FC = () => {
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  const { setLanguage, language } = useLanguageStore();
  const { user, session } = useAuthStore();
  const [isScrolled, setIsScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState<string>('');

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const changeLanguage = (lang: string) => {
    i18n.changeLanguage(lang);
    setLanguage(lang);
  };

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/auth/login');
  }

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      if (searchQuery.trim()) {
        navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      }
    }
  };

  return (
    <Navbar
      isBordered={isScrolled}
      isBlurred={false}
      className={`transition-all duration-300 ${isScrolled ? 'bg-black/80 backdrop-blur-md' : 'bg-gradient-to-b from-black/60 to-transparent'} dark border-b-none`}
      maxWidth="full"
    >
      <NavbarBrand className="gap-6">
        <p className="font-bold text-xl text-red-600">AMEECINE</p>
        <NavbarContent className="hidden sm:flex gap-4" justify="center">
          <NavbarItem>
            <Link color="foreground" to="/" className="hover:text-red-600 transition-colors">
              {t('navbar.home')}
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link color="foreground" to="/movie/popular" className="hover:text-red-600 transition-colors">
              {t('navbar.movies')}
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link color="foreground" to="/tv" className="hover:text-red-600 transition-colors">
              {t('navbar.tvshows')}
            </Link>
          </NavbarItem>
          <NavbarItem>
            <Link color="foreground" to="/movie/mylist" className="hover:text-red-600 transition-colors">
              {t('navbar.mylist')}
            </Link>
          </NavbarItem>
        </NavbarContent>
      </NavbarBrand>

      <NavbarContent justify="end" className="gap-4">
        <Input
          classNames={{
            base: 'max-w-full sm:max-w-[10rem] h-10',
            mainWrapper: 'h-full',
            input: 'text-small',
            inputWrapper: 'h-full font-normal text-default-500 bg-default-400/20',
          }}
          placeholder={t('navbar.search')}
          type="search"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          onKeyDown={handleSearch}
        />

        <Dropdown>
          <DropdownTrigger>
            <Button isIconOnly variant="light">
              <GlobeIcon size={20} />
            </Button>
          </DropdownTrigger>
          <DropdownMenu 
            aria-label="Language"
            variant="flat"
            selectionMode="single"
            selectedKeys={new Set([language])}
          >
            <DropdownItem key="en-US" onClick={() => changeLanguage('en-US')}>
              English
            </DropdownItem>
            <DropdownItem key="vi-VN" onClick={() => changeLanguage('vi-VN')}>
              Tiếng Việt
            </DropdownItem>
            <DropdownItem key="ja-JP" onClick={() => changeLanguage('ja-JP')}>
              日本語
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>

        {
          session && user ? (
            <Dropdown>
          <DropdownTrigger>
            <Avatar
              isBordered
              as="button"
              className="transition-transform"
              color="default"
              name={user?.user_metadata?.full_name || 'User'}
              size="sm"
              src={user?.user_metadata?.avatar_url || undefined}
            />
          </DropdownTrigger>
          <DropdownMenu aria-label="Profile Actions" variant="flat">
            <DropdownItem key="profile" className="h-14 gap-2" onClick={() => navigate('/profile')}>
              <p className="font-semibold">{user?.user_metadata?.full_name || user?.email}</p>
            </DropdownItem>
            <DropdownItem key="settings">{t('dropdown.settings')}</DropdownItem>
            <DropdownItem key="help_and_feedback">{t('dropdown.help')}</DropdownItem>
            <DropdownItem key="logout" color="danger" onClick={handleLogout}>
              {t('dropdown.logout')}
            </DropdownItem>
          </DropdownMenu>
        </Dropdown>
          ) : (
            <div className="flex items-center gap-2">
              <Button 
                variant="ghost" 
                onPress={() => navigate('/auth/login')}
              >
                {t('navbar.login')}
              </Button>
                <Button 
                className="text-[#ee1e1e]"
                variant="flat" 
                onPress={() => navigate('/auth/signup')}
              >
                {t('navbar.signup')}
              </Button>
            </div>
          )
        }
      </NavbarContent>
    </Navbar>
  );
};

export default Header;
