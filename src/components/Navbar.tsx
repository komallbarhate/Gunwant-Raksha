import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  visible: boolean;
  onNavigate: (sectionId: string) => void;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'our-story', label: 'Our Story' },
  { id: 'celebrations', label: 'Celebrations' },
  { id: 'gallery', label: 'Gallery' },
  { id: 'venue', label: 'Venue' },
];

export const Navbar: React.FC<NavbarProps> = ({ visible, onNavigate }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 transition-all duration-500 ${
        visible ? 'translate-y-0 opacity-100' : '-translate-y-full opacity-0 pointer-events-none'
      } ${
        scrolled
          ? 'border-b border-[#C6A467]/25 bg-[#FAF7F2]/92 backdrop-blur-md shadow-[0_6px_24px_-12px_rgba(47,43,38,0.12)]'
          : 'bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex max-w-6xl items-center justify-end px-5 py-3.5 md:justify-center md:px-8"
      >
        {/* Desktop links */}
        <ul className="hidden items-center gap-8 md:flex">
          {NAV_ITEMS.map((item) => (
            <li key={item.id}>
              <button
                type="button"
                onClick={() => handleLinkClick(item.id)}
                className="relative font-sans text-xs font-medium uppercase tracking-[0.2em] text-[#2F2B26]/85 transition-colors hover:text-[#5E6B52] after:absolute after:-bottom-1 after:left-0 after:h-px after:w-0 after:bg-[#C6A467] after:transition-all after:duration-300 hover:after:w-full"
              >
                {item.label}
              </button>
            </li>
          ))}
        </ul>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#C6A467]/40 bg-[#FAF7F2]/90 text-[#2F2B26] md:hidden"
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#C6A467]/25 bg-[#FAF7F2]/98 px-6 pb-6 pt-4 shadow-lg backdrop-blur-md md:hidden">
          <ul className="flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <button
                  type="button"
                  onClick={() => handleLinkClick(item.id)}
                  className="w-full rounded-lg px-3 py-3 text-left font-sans text-xs font-medium uppercase tracking-[0.22em] text-[#2F2B26] transition-colors hover:bg-[#F3EDE2] hover:text-[#5E6B52]"
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </header>
  );
};
