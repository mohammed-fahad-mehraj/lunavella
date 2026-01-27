import { motion } from "framer-motion";
import type { MenuItem } from "@shared/schema";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

interface MenuItemCardProps {
  item: MenuItem;
  featured?: boolean;
}

export function MenuItemCard({ item, featured = false }: MenuItemCardProps) {
  return (
    <motion.div
      whileHover={{ y: -5 }}
      transition={{ type: "spring", stiffness: 300 }}
    >
      <Card className={`h-full overflow-hidden border-none shadow-md hover:shadow-xl transition-shadow duration-300 bg-white ${featured ? 'flex flex-col md:flex-row' : 'flex flex-col'}`}>
        
        {/* Image Section */}
        <div className={`relative overflow-hidden ${featured ? 'w-full md:w-1/2 h-64 md:h-auto' : 'w-full h-48'}`}>
          <img 
            src={item.imageUrl || "https://images.unsplash.com/photo-1546549032-9571cd6b27df?auto=format&fit=crop&q=80"} 
            alt={item.name}
            className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
          />
          {/* HTML Comment for Image Fallback: Italian food pasta pizza generic */}
          
          <div className="absolute top-3 left-3 flex gap-2">
            {item.isSignature && (
              <Badge className="bg-accent hover:bg-accent/90 text-white border-none shadow-sm">
                Signature
              </Badge>
            )}
            <Badge variant="secondary" className="bg-white/90 backdrop-blur-sm text-foreground font-medium shadow-sm">
              {item.category}
            </Badge>
          </div>
        </div>

        {/* Content Section */}
        <div className={`p-6 flex flex-col flex-grow justify-between ${featured ? 'w-full md:w-1/2 md:p-8 lg:p-10' : ''}`}>
          <div>
            <div className="flex justify-between items-start mb-2">
              <h3 className={`font-serif font-bold text-foreground ${featured ? 'text-2xl md:text-3xl' : 'text-xl'}`}>
                {item.name}
              </h3>
              <span className={`font-bold text-primary ${featured ? 'text-2xl' : 'text-lg'}`}>
                {item.price}
              </span>
            </div>
            
            <p className="text-muted-foreground leading-relaxed mt-2">
              {item.description}
            </p>
          </div>
          
          {featured && (
            <div className="mt-6">
              <span className="inline-block px-4 py-2 rounded-full bg-primary/10 text-primary font-medium text-sm">
                Chef's Recommendation
              </span>
            </div>
          )}
        </div>
      </Card>
    </motion.div>
  );
}
