require("dotenv").config();
const connectDB = require("./config/db");
const Product = require("./models/Product");

const products = [
  {
    name: "Classic White T-Shirt",
    description: "Soft cotton tee",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 50,
  },
  {
    name: "Black Slim Jeans",
    description: "Stretch denim",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1542272454315-4c01d7abdf4a?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 30,
  },
  {
    name: "Grey Hoodie",
    description: "Fleece lined",
    price: 1599,
    image:
      "https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["S", "M", "L", "XL"],
    stock: 40,
  },
  {
    name: "Floral Dress",
    description: "Summer dress",
    price: 1899,
    image:
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 25,
  },
  {
    name: "Blue Denim Jacket",
    description: "Classic denim jacket",
    price: 2499,
    image:
      "https://images.unsplash.com/photo-1523205565295-f8e91625443b?auto=format&fit=crop&w=800&q=80",
    category: "Women",
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
  },
  {
    name: "Kids Red Hoodie",
    description: "Warm & cozy",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1519241047957-be31d7379a5d?auto=format&fit=crop&w=800&q=80",
    category: "Kids",
    sizes: ["S", "M"],
    stock: 35,
  },
  {
    name: "Black Leather Jacket",
    description: "Faux leather",
    price: 4999,
    image:
      "https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 10,
  },
  {
    name: "Striped Polo Shirt",
    description: "Casual polo",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1626557981101-aae6f84aa6ff?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["S", "M", "L"],
    stock: 60,
  },
  {
    name: "Summer Shorts",
    description: "Lightweight shorts",
    price: 699,
    image:
      "https://images.unsplash.com/photo-1591195853828-11db59a44f6b?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 55,
  },
  {
    name: "Backpack",
    description: "Everyday backpack",
    price: 1299,
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    sizes: [],
    stock: 100,
  },
  {
    name: "Women's Leggings",
    description: "Stretchy leggings",
    price: 899,
    image:
      "https://images.unsplash.com/photo-1506619216599-9d16d0903dfd?auto=format&fit=crop&w=800&q=80",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 75,
  },
  {
    name: "Maxi Dress",
    description: "Evening wear",
    price: 2999,
    image:
      "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
    category: "Women",
    sizes: ["M", "L"],
    stock: 15,
  },
  {
    name: "Ankle Boots",
    description: "Leather look",
    price: 3499,
    image:
      "https://images.unsplash.com/photo-1543163521-1bf539c55dd2?auto=format&fit=crop&w=800&q=80",
    category: "Women",
    sizes: ["7", "8", "9"],
    stock: 22,
  },
  {
    name: "Sunglasses",
    description: "UV protection",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1511499767150-a48a237f0083?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    sizes: [],
    stock: 200,
  },
  {
    name: "Winter Coat",
    description: "Padded coat",
    price: 3999,
    image:
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["M", "L", "XL"],
    stock: 18,
  },
  {
    name: "Denim Skirt",
    description: "Casual skirt",
    price: 999,
    image:
      "https://images.unsplash.com/photo-1605763240004-7e93b172d754?auto=format&fit=crop&w=800&q=80",
    category: "Women",
    sizes: ["S", "M", "L"],
    stock: 27,
  },
  {
    name: "Kids T-Shirt",
    description: "Colorful tee",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1519457431-44ccd64a579b?auto=format&fit=crop&w=800&q=80",
    category: "Kids",
    sizes: ["XS", "S", "M"],
    stock: 80,
  },
  {
    name: "Athletic Sneakers",
    description: "Run-friendly",
    price: 2599,
    image:
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=800&q=80",
    category: "Men",
    sizes: ["8", "9", "10"],
    stock: 40,
  },
  {
    name: "Yoga Mat",
    description: "Non-slip",
    price: 799,
    image:
      "https://images.unsplash.com/photo-1601925260368-ae2f83cf8b7f?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    sizes: [],
    stock: 150,
  },
  {
    name: "Knitted Scarf",
    description: "Wool blend",
    price: 499,
    image:
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?auto=format&fit=crop&w=800&q=80",
    category: "Accessories",
    sizes: [],
    stock: 120,
  },
];

const seed = async () => {
  try {
    await connectDB();

    await Product.deleteMany();

    await Product.insertMany(products);
    console.log("Products seeded successfully with valid images!");
    process.exit(0);
  } catch (err) {
    console.error("Seeding error:", err);
    process.exit(1);
  }
};

seed();
