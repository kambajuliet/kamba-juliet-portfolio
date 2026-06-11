import { useState } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-b-[#FDD1A5] bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="font-serif text-2xl font-bold tracking-tight text-primary">
          Kamba Juliet
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          <Link href="/about" className="text-sm font-medium hover:text-accent transition-colors">
            About
          </Link>
          <Link href="/projects" className="text-sm font-medium hover:text-accent transition-colors">
            Projects
          </Link>
          <Link href="/skills" className="text-sm font-medium hover:text-accent transition-colors">
            Skills
          </Link>
          <Link href="/experience" className="text-sm font-medium hover:text-accent transition-colors">
            Experience
          </Link>
          <Link href="/contact" className="text-sm font-medium hover:text-accent transition-colors">
            Contact
          </Link>
        </div>

        {/* Mobile Nav Toggle */}
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </Button>
      </div>

      {/* Mobile Nav Menu */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 py-4 space-y-4 shadow-lg">
          <Link href="/about" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
            About
          </Link>
          <Link href="/projects" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
            Projects
          </Link>
          <Link href="/skills" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
            Skills
          </Link>
          <Link href="/experience" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
            Experience
          </Link>
          <Link href="/contact" className="block text-sm font-medium hover:text-accent transition-colors" onClick={() => setIsOpen(false)}>
            Contact
          </Link>
        </div>
      )}
    </nav>
  );
}
