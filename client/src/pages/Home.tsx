import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Star, Clock, MapPin, Phone } from "lucide-react";
import { useMenu } from "@/hooks/use-menu";
import { Navigation } from "@/components/Navigation";
import { MenuItemCard } from "@/components/MenuItemCard";
import { ReservationForm } from "@/components/ReservationForm";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Skeleton } from "@/components/ui/skeleton";

export default function Home() {
  const { data: menuItems, isLoading } = useMenu();

  const signatureDishes = menuItems?.filter(item => item.isSignature).slice(0, 3) || [];
  
  // Group menu items by category
  const categories = ["Starters", "Pasta", "Pizza", "Desserts"];
  const groupedMenu = categories.map(category => ({
    name: category,
    items: menuItems?.filter(item => item.category === category) || []
  })).filter(group => group.items.length > 0);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { 
        staggerChildren: 0.1 
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <div className="min-h-screen bg-background text-foreground font-sans">
      <Navigation />

      {/* Hero Section */}
      <section id="hero" className="relative h-screen min-h-[700px] flex items-center justify-center overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-black/40 z-10" />
          <img 
            src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80" 
            alt="Italian Restaurant Interior" 
            className="w-full h-full object-cover"
          />
          {/* HTML Comment: Italian restaurant interior elegant dining */}
        </div>

        {/* Hero Content */}
        <div className="relative z-20 container mx-auto px-4 text-center text-white">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-sm font-medium tracking-widest uppercase mb-6 backdrop-blur-sm bg-white/10">
              Est. 1985
            </span>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-serif font-bold mb-6 text-shadow-lg leading-tight">
              Authentic Italian Flavors,<br />Crafted With Love.
            </h1>
            <p className="text-xl md:text-2xl text-white/90 max-w-2xl mx-auto mb-10 font-light leading-relaxed">
              Handmade pasta, fresh local ingredients, and timeless family recipes straight from the heart of Tuscany.
            </p>
            
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button 
                onClick={() => document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-primary hover:bg-primary/90 text-white border-none shadow-lg hover:scale-105 transition-all duration-300"
              >
                View Our Menu
              </Button>
              <Button 
                onClick={() => document.getElementById('reservation')?.scrollIntoView({ behavior: 'smooth' })}
                size="lg" 
                variant="outline"
                className="w-full sm:w-auto text-lg h-14 px-8 rounded-full bg-white/10 hover:bg-white text-white hover:text-primary border-white backdrop-blur-sm transition-all duration-300"
              >
                Book a Table
              </Button>
            </div>
          </motion.div>
        </div>
        
        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-20 text-white/70"
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <div className="flex flex-col items-center gap-2">
            <span className="text-xs uppercase tracking-widest">Scroll</span>
            <ArrowRight className="rotate-90" size={20} />
          </div>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background relative overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            {[
              { 
                icon: <Star className="w-8 h-8 text-accent" />, 
                title: "Michelin Recognized", 
                desc: "Award-winning flavors that bring Italy to your plate." 
              },
              { 
                icon: <MapPin className="w-8 h-8 text-accent" />, 
                title: "Local Ingredients", 
                desc: "We source the freshest produce from local farmers daily." 
              },
              { 
                icon: <Clock className="w-8 h-8 text-accent" />, 
                title: "Time-Honored Recipes", 
                desc: "Dishes passed down through three generations of chefs." 
              },
            ].map((feature, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="p-8 rounded-2xl bg-white border border-border/50 shadow-sm hover:shadow-md transition-all"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-accent/10 mb-6">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-serif font-bold mb-3">{feature.title}</h3>
                <p className="text-muted-foreground">{feature.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 md:py-32 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
            <motion.div 
              className="lg:w-1/2 relative"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl">
                <img 
                  src="https://pixabay.com/get/g58034af91faee03888f30419a59f9d73b555d6a68176805eeebd8690a1ce26e90f4208bd63da055a9182e92aa2ae96567ef8ff2ae704861f426c6e36af7878ee_1280.jpg" 
                  alt="Chef cooking pasta" 
                  className="w-full h-auto"
                />
                {/* HTML Comment: Chef cooking in kitchen pasta flour */}
              </div>
              {/* Decorative elements */}
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-accent rounded-full -z-0 opacity-20 blur-2xl"></div>
              <div className="absolute -top-6 -left-6 w-40 h-40 bg-primary rounded-full -z-0 opacity-20 blur-2xl"></div>
            </motion.div>

            <motion.div 
              className="lg:w-1/2"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <span className="text-accent font-medium tracking-widest uppercase text-sm">Our Story</span>
              <h2 className="text-4xl md:text-5xl font-serif font-bold mt-4 mb-6 text-foreground">
                A Tradition of Taste since 1985
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-6">
                Lunavella began as a small family kitchen in the hills of Tuscany. Nonna Maria believed that food was the language of love, and every dish tells a story of tradition, patience, and passion.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Today, we bring those same authentic flavors to you. Our pasta is handmade fresh every morning, our sauces simmer for hours, and our hospitality is as warm as the Italian sun.
              </p>
              
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-primary">
                  <img src="https://images.unsplash.com/photo-1583394293214-28ded15ee548?auto=format&fit=crop&q=80" alt="Head Chef" className="object-cover w-full h-full" />
                </div>
                <div>
                  <p className="font-serif font-bold text-lg">Marco Rossi</p>
                  <p className="text-sm text-muted-foreground">Head Chef</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-20 md:py-32 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <span className="text-accent font-medium tracking-widest uppercase text-sm">Discover</span>
            <h2 className="text-4xl md:text-5xl font-serif font-bold mt-2 mb-4">Our Menu</h2>
            <Separator className="w-24 mx-auto bg-primary h-1 rounded-full mb-6" />
            <p className="text-muted-foreground text-lg">
              Explore our selection of handcrafted dishes, prepared daily with passion and the finest seasonal ingredients.
            </p>
          </div>

          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3, 4, 5, 6].map((i) => (
                <div key={i} className="h-96 rounded-2xl overflow-hidden bg-muted animate-pulse" />
              ))}
            </div>
          ) : (
            <div className="space-y-20">
              {/* Signature Dishes */}
              {signatureDishes.length > 0 && (
                <motion.div 
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={containerVariants}
                  className="mb-20"
                >
                  <h3 className="text-3xl font-serif font-bold mb-8 text-center text-primary">Chef's Signature Dishes</h3>
                  <div className="grid grid-cols-1 gap-8">
                    {signatureDishes.map((item) => (
                      <motion.div key={item.id} variants={itemVariants}>
                        <MenuItemCard item={item} featured={true} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Full Menu Categories */}
              {groupedMenu.map((group) => (
                <motion.div 
                  key={group.name}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, margin: "-100px" }}
                  variants={containerVariants}
                >
                  <div className="flex items-center gap-4 mb-8">
                    <h3 className="text-3xl font-serif font-bold text-foreground">{group.name}</h3>
                    <div className="h-px bg-border flex-grow" />
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {group.items.map((item) => (
                      <motion.div key={item.id} variants={itemVariants}>
                        <MenuItemCard item={item} />
                      </motion.div>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Reservation Section */}
      <section id="reservation" className="py-20 md:py-32 bg-primary relative overflow-hidden text-white">
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 items-center">
            <div className="lg:w-1/2 text-center lg:text-left">
              <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 text-white">Join Us for Dinner</h2>
              <p className="text-xl text-white/80 mb-8 leading-relaxed">
                Whether it's a romantic dinner for two, a family gathering, or a celebration with friends, we promise an unforgettable dining experience.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mt-8">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-full text-accent-foreground">
                    <Clock size={24} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif font-bold text-lg">Opening Hours</h4>
                    <p className="text-white/70">Mon-Sun: 11am - 11pm</p>
                    <p className="text-white/70">Happy Hour: 4pm - 7pm</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-white/10 rounded-full text-accent-foreground">
                    <Phone size={24} />
                  </div>
                  <div className="text-left">
                    <h4 className="font-serif font-bold text-lg">Contact Us</h4>
                    <p className="text-white/70">+1 (555) 123-4567</p>
                    <p className="text-white/70">hello@lunavella.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 w-full">
              <ReservationForm />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-white py-12 border-t border-white/10">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-serif font-bold mb-2">Lunavella</h3>
              <p className="text-white/50 text-sm">© 2024 Lunavella Ristorante. All rights reserved.</p>
            </div>
            
            <div className="flex gap-6">
              {['Instagram', 'Facebook', 'Twitter', 'TripAdvisor'].map((social) => (
                <a key={social} href="#" className="text-white/60 hover:text-white transition-colors text-sm uppercase tracking-wider">
                  {social}
                </a>
              ))}
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
