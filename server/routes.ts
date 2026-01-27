import type { Express } from "express";
import type { Server } from "http";
import { storage } from "./storage";
import { api } from "@shared/routes";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.get(api.menu.list.path, async (req, res) => {
    const items = await storage.getMenuItems();
    res.json(items);
  });

  // Seed data function
  await seedDatabase();

  return httpServer;
}

async function seedDatabase() {
  const existingItems = await storage.getMenuItems();
  if (existingItems.length > 0) return;

  const seedData = [
    // Starters
    {
      category: "Starters",
      name: "Bruschetta Classica",
      description: "Toasted homemade bread topped with fresh tomatoes, basil, garlic, and extra virgin olive oil.",
      price: "$12",
      isSignature: false,
      imageUrl: "https://images.unsplash.com/photo-1572695157369-a294955ec932?w=800&q=80",
    },
    {
      category: "Starters",
      name: "Burrata & Olive Oil",
      description: "Creamy burrata cheese served with cherry tomatoes, arugula, and balsamic glaze.",
      price: "$16",
      isSignature: false,
      imageUrl: "https://images.unsplash.com/photo-1628189873030-a33d93963286?w=800&q=80",
    },
    // Pasta
    {
      category: "Pasta",
      name: "Tagliatelle al Ragù",
      description: "Slow-cooked beef and pork ragù served over fresh handmade tagliatelle pasta.",
      price: "$24",
      isSignature: true,
      imageUrl: "https://images.unsplash.com/photo-1555949258-eb67b1ef0ceb?w=800&q=80",
    },
    {
      category: "Pasta",
      name: "Cacio e Pepe",
      description: "A Roman classic with Pecorino Romano cheese and freshly cracked black pepper.",
      price: "$20",
      isSignature: false,
      imageUrl: "https://images.unsplash.com/photo-1621996346565-e3dbc646d9a9?w=800&q=80",
    },
    {
      category: "Pasta",
      name: "Truffle Mushroom Pasta",
      description: "Creamy truffle sauce with wild mushrooms and parmesan.",
      price: "$28",
      isSignature: true,
      imageUrl: "https://images.unsplash.com/photo-1611270629569-8b357cb88da9?w=800&q=80",
    },
    // Pizza
    {
      category: "Pizza",
      name: "Margherita",
      description: "San Marzano tomato sauce, fresh mozzarella di bufala, basil, and olive oil.",
      price: "$18",
      isSignature: true,
      imageUrl: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=800&q=80",
    },
    {
      category: "Pizza",
      name: "Prosciutto e Funghi",
      description: "Tomato sauce, mozzarella, prosciutto cotto, and fresh mushrooms.",
      price: "$22",
      isSignature: false,
      imageUrl: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=800&q=80",
    },
    // Desserts
    {
      category: "Desserts",
      name: "Tiramisu",
      description: "Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.",
      price: "$10",
      isSignature: false,
      imageUrl: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=800&q=80",
    },
    {
      category: "Desserts",
      name: "Panna Cotta",
      description: "Silky vanilla cream pudding topped with wild berry coulis.",
      price: "$9",
      isSignature: false,
      imageUrl: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800&q=80",
    },
  ];

  for (const item of seedData) {
    await storage.createMenuItem(item);
  }
}
