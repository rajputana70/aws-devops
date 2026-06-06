'use client';

import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { useState } from 'react';

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary to-secondary"></div>
          <span className="font-bold text-lg text-foreground hidden sm:inline">DevOps Hub</span>
        </Link>
        <div className="hidden md:flex items-center gap-8">
          <Link href="/tools" className="text-foreground/80 hover:text-foreground transition">Tools</Link>
          <Link href="/tools/compare" className="text-foreground/80 hover:text-foreground transition">Compare</Link>
          <Link href="/learning-paths" className="text-foreground/80 hover:text-foreground transition">Learning Paths</Link>
          <Link href="/tutorials" className="text-foreground/80 hover:text-foreground transition">Tutorials</Link>
          <Link href="/projects" className="text-foreground/80 hover:text-foreground transition">Projects</Link>
          <div className="relative group">
            <button className="text-foreground/80 hover:text-foreground transition">Resources ▼</button>
            <div className="absolute left-0 mt-0 w-56 bg-card border border-border rounded-lg shadow-lg hidden group-hover:block z-10">
              <Link href="/guide" className="block px-4 py-2 hover:bg-muted rounded-t-lg transition">
                Complete Guide
              </Link>
              <Link href="/resources/faq" className="block px-4 py-2 hover:bg-muted transition">
                FAQ
              </Link>
              <Link href="/resources/glossary" className="block px-4 py-2 hover:bg-muted transition">
                Glossary
              </Link>
              <Link href="/resources/best-practices" className="block px-4 py-2 hover:bg-muted transition">
                Best Practices
              </Link>
              <Link href="/resources/case-studies" className="block px-4 py-2 hover:bg-muted transition">
                Case Studies
              </Link>
              <Link href="/resources/cheat-sheets" className="block px-4 py-2 hover:bg-muted transition">
                Cheat Sheets
              </Link>
              <Link href="/analytics" className="block px-4 py-2 hover:bg-muted rounded-b-lg transition">
                Analytics
              </Link>
            </div>
          </div>
          <Link href="/roadmap" className="text-foreground/80 hover:text-foreground transition">Roadmap</Link>
          <Button asChild variant="outline" size="sm">
            <Link href="/tools">Get Started</Link>
          </Button>
        </div>
        <div className="md:hidden flex items-center gap-4">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-foreground/80 hover:text-foreground transition"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? '✕' : '☰'}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-background/95 backdrop-blur-sm">
          <div className="px-4 py-4 space-y-2">
            <Link
              href="/tools"
              className="block px-4 py-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tools
            </Link>
            <Link
              href="/tools/compare"
              className="block px-4 py-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Compare Tools
            </Link>
            <Link
              href="/learning-paths"
              className="block px-4 py-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Learning Paths
            </Link>
            <Link
              href="/tutorials"
              className="block px-4 py-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Tutorials
            </Link>
            <Link
              href="/projects"
              className="block px-4 py-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Projects
            </Link>
            <div className="px-4 py-2">
              <p className="text-xs font-semibold text-foreground/60 mb-2">Resources</p>
              <div className="space-y-1 pl-2 border-l border-border">
                <Link
                  href="/guide"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Complete Guide
                </Link>
                <Link
                  href="/resources/faq"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  FAQ
                </Link>
                <Link
                  href="/resources/glossary"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Glossary
                </Link>
                <Link
                  href="/resources/best-practices"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Best Practices
                </Link>
                <Link
                  href="/resources/case-studies"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Case Studies
                </Link>
                <Link
                  href="/resources/cheat-sheets"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Cheat Sheets
                </Link>
                <Link
                  href="/analytics"
                  className="block text-sm text-foreground/80 hover:text-foreground transition"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Analytics
                </Link>
              </div>
            </div>
            <Link
              href="/roadmap"
              className="block px-4 py-2 text-foreground/80 hover:text-foreground hover:bg-muted rounded transition"
              onClick={() => setMobileMenuOpen(false)}
            >
              Roadmap
            </Link>
            <Button asChild className="w-full bg-primary text-primary-foreground">
              <Link href="/tools">Get Started</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
