export const categories = [
  { id: 1, name: "Pizza", icon: "🍕" },
  { id: 2, name: "Burger", icon: "🍔" },
  { id: 3, name: "Sushi", icon: "🍣" },
  { id: 4, name: "Biryani", icon: "🍛" },
  { id: 5, name: "Desserts", icon: "🍰" },
  { id: 6, name: "Salad", icon: "🥗" },
  { id: 7, name: "Noodles", icon: "🍜" },
  { id: 8, name: "Drinks", icon: "🥤" },
];

export const restaurants = [
  {
    id: 1,
    name: "Bella Italia",
    cuisine: "Italian, Pizza, Pasta",
    rating: 4.5,
    deliveryTime: "25-30 min",
    deliveryFee: 1.99,
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=800&q=80",
    promoted: true,
  },
  {
    id: 2,
    name: "Burger Hub",
    cuisine: "American, Burgers, Fries",
    rating: 4.2,
    deliveryTime: "15-20 min",
    deliveryFee: 0.99,
    priceRange: "$",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=800&q=80",
    promoted: false,
  },
  {
    id: 3,
    name: "Sushi Master",
    cuisine: "Japanese, Sushi, Asian",
    rating: 4.8,
    deliveryTime: "30-40 min",
    deliveryFee: 2.99,
    priceRange: "$$$",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=800&q=80",
    promoted: true,
  },
  {
    id: 4,
    name: "Spice Route",
    cuisine: "Indian, Biryani, Curry",
    rating: 4.6,
    deliveryTime: "20-30 min",
    deliveryFee: 1.49,
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80",
    promoted: false,
  },
  {
    id: 5,
    name: "Green Bowl",
    cuisine: "Healthy, Salads, Vegan",
    rating: 4.3,
    deliveryTime: "15-25 min",
    deliveryFee: 1.99,
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=800&q=80",
    promoted: false,
  },
  {
    id: 6,
    name: "Wok This Way",
    cuisine: "Chinese, Noodles, Asian",
    rating: 4.4,
    deliveryTime: "25-35 min",
    deliveryFee: 1.49,
    priceRange: "$$",
    image:
      "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=800&q=80",
    promoted: true,
  },
];

export const menuItems = {
  1: [
    {
      id: 101,
      name: "Margherita Pizza",
      description: "Classic pizza with tomato, mozzarella & fresh basil",
      price: 8.99,
      rating: 4.6,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=600&q=80",
    },
    {
      id: 102,
      name: "Pepperoni Pizza",
      description: "Loaded with pepperoni and mozzarella cheese",
      price: 10.99,
      rating: 4.7,
      isVeg: false,
      image:
        "https://images.unsplash.com/photo-1628840042765-356cda07504e?w=600&q=80",
    },
    {
      id: 103,
      name: "Creamy Alfredo Pasta",
      description: "Fettuccine tossed in a rich creamy alfredo sauce",
      price: 9.49,
      rating: 4.4,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1645112411341-6c4fd023714a?w=600&q=80",
    },
    {
      id: 104,
      name: "Garlic Bread",
      description: "Toasted baguette with garlic butter & herbs",
      price: 3.99,
      rating: 4.3,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1573140247632-f8fd74997d5c?w=600&q=80",
    },
  ],
  2: [
    {
      id: 201,
      name: "Classic Cheeseburger",
      description: "Beef patty, cheddar cheese, lettuce & special sauce",
      price: 6.99,
      rating: 4.5,
      isVeg: false,
      image:
        "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600&q=80",
    },
    {
      id: 202,
      name: "Veggie Burger",
      description: "Grilled veggie patty with fresh greens",
      price: 6.49,
      rating: 4.1,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1520072959219-c595dc870360?w=600&q=80",
    },
    {
      id: 203,
      name: "Crispy Fries",
      description: "Golden crispy fries with a hint of sea salt",
      price: 2.99,
      rating: 4.4,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?w=600&q=80",
    },
  ],
  3: [
    {
      id: 301,
      name: "Salmon Nigiri Set",
      description: "Fresh salmon nigiri, 8 pieces",
      price: 12.99,
      rating: 4.9,
      isVeg: false,
      image:
        "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=600&q=80",
    },
    {
      id: 302,
      name: "Veggie Roll",
      description: "Cucumber, avocado & carrot roll, 8 pieces",
      price: 8.49,
      rating: 4.3,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1617196034183-421b4917c92d?w=600&q=80",
    },
  ],
  4: [
    {
      id: 401,
      name: "Chicken Biryani",
      description: "Fragrant basmati rice cooked with spiced chicken",
      price: 9.99,
      rating: 4.7,
      isVeg: false,
      image:
        "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?w=600&q=80",
    },
    {
      id: 402,
      name: "Paneer Butter Masala",
      description: "Cottage cheese in a rich buttery tomato gravy",
      price: 8.49,
      rating: 4.5,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600&q=80",
    },
  ],
  5: [
    {
      id: 501,
      name: "Quinoa Buddha Bowl",
      description: "Quinoa, chickpeas, avocado & tahini dressing",
      price: 7.99,
      rating: 4.4,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600&q=80",
    },
  ],
  6: [
    {
      id: 601,
      name: "Kung Pao Noodles",
      description: "Wok-tossed noodles with peanuts & chili",
      price: 7.49,
      rating: 4.3,
      isVeg: true,
      image:
        "https://images.unsplash.com/photo-1585032226651-759b368d7246?w=600&q=80",
    },
  ],
};

export const recommendedDishes = Object.values(menuItems)
  .flat()
  .filter((d) => d.rating >= 4.5)
  .slice(0, 8);
