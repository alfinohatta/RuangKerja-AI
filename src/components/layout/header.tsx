"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { Menu, Bot } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle, SheetDescription } from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#technology', label: 'Technology' },
  { href: '#indonesia', label: 'For Indonesia' },
  { href: '#pricing', label: 'Pricing' },
  { href: '#partners', label: 'Partners' },
  { href: '#testimonials', label: 'Testimonials' },
  { href: '#contact', label: 'Contact' },
  { href: '#faq', label: 'FAQ' },
];

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement, MouseEvent>) => {
    e.preventDefault();
    const href = e.currentTarget.href;
    const targetId = href.replace(/.*#/, "");
    const elem = document.getElementById(targetId);
    elem?.scrollIntoView({
      behavior: 'smooth',
    });
    // Close mobile menu on navigation
    setIsMobileMenuOpen(false);
  };

  return (
    <header className={cn(
      "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
      isScrolled ? "bg-background/80 backdrop-blur-lg shadow-lg border-b border-white/10" : "bg-transparent"
    )}>
      <div className="container mx-auto px-4 md:px-6 flex h-20 items-center justify-between">
        <Link href="#home" onClick={handleLinkClick} className="flex items-center gap-2 group">
          <Bot className="h-7 w-7 text-primary drop-shadow-[0_2px_4px_rgba(var(--primary),0.5)] group-hover:text-accent transition-colors duration-300 group-hover:animate-pulse" />
          <span className="font-headline text-2xl font-bold text-foreground group-hover:text-primary transition-colors">RuangKerja AI</span>
        </Link>
        <nav className="hidden lg:flex gap-x-1 items-center">
          {navLinks.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={handleLinkClick}
              className="px-3 py-2 rounded-md text-sm font-medium text-muted-foreground transition-all duration-200 hover:text-primary hover:bg-white/5"
            >
              {link.label}
            </Link>
          ))}
        </nav>
        <div className="lg:hidden">
          <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6 text-foreground" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-background/95 backdrop-blur-xl">
              <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
              <SheetDescription className="sr-only">
                A list of navigation links to sections of the page.
              </SheetDescription>
              <div className="flex flex-col gap-6 p-6">
                <Link href="#home" onClick={handleLinkClick} className="flex items-center gap-2 mb-4">
                  <Bot className="h-6 w-6 text-primary" />
                  <span className="font-headline text-xl font-bold text-foreground">RuangKerja AI</span>
                </Link>
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    onClick={handleLinkClick}
                    className="text-lg font-medium text-foreground hover:text-primary"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
