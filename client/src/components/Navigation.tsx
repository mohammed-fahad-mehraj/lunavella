import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { Menu, X, UtensilsCrossed } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";

export function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    // If not on home page, go home first (simplified for single page app)
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  const navLinks = [
    { label: "Home", id: "hero" },
    { label: "Menu", id: "menu" },
    { label: "Our Story", id: "about" },
    { label: "Reserve", id: "reservation" },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/95 backdrop-blur-md shadow-sm py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
        {/* Logo */}
        <div 
          onClick={() => scrollToSection("hero")}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="p-2 bg-primary rounded-full text-white group-hover:bg-accent transition-colors duration-300">
            <UtensilsCrossed size={24} />
          </div>
          <span className={`text-2xl font-serif font-bold tracking-tight ${scrolled ? "text-foreground" : "text-white"}`}>
            Lunavella
          </span>
        </div>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <button
              key={link.label}
              onClick={() => scrollToSection(link.id)}
              className={`text-sm font-medium tracking-wide hover:text-accent transition-colors ${
                scrolled ? "text-muted-foreground" : "text-white/90"
              }`}
            >
              {link.label}
            </button>
          ))}
          <Button
            onClick={() => scrollToSection("reservation")}
            variant={scrolled ? "default" : "secondary"}
            className="font-semibold shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
          >
            Book a Table
          </Button>
        </nav>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileMenuOpen(true)}
        >
          <Menu className={scrolled ? "text-foreground" : "text-white"} />
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: "100%" }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: "100%" }}
            transition={{ type: "spring", damping: 25, stiffness: 200 }}
            className="fixed inset-0 bg-background z-50 flex flex-col items-center justify-center space-y-8 md:hidden"
          >
            <button
              className="absolute top-6 right-6 p-2 text-muted-foreground hover:text-foreground"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} />
            </button>
            
            <UtensilsCrossed size={48} className="text-primary mb-4" />
            
            {navLinks.map((link) => (
              <button
                key={link.label}
                onClick={() => scrollToSection(link.id)}
                className="text-2xl font-serif font-medium text-foreground hover:text-accent transition-colors"
              >
                {link.label}
              </button>
            ))}
            
            <Button
              onClick={() => scrollToSection("reservation")}
              className="mt-8 px-8 py-6 text-lg"
            >
              Book a Table
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
