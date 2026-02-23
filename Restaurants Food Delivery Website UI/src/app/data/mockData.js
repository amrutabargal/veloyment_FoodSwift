export const categories = [
  { id: 1, name: 'Pizza', image: 'https://images.unsplash.com/photo-1743615357582-375c0400064d?q=80&w=1080' },
  { id: 2, name: 'Burgers', image: 'https://images.unsplash.com/photo-1767065703793-7012f5fced19?q=80&w=1080' },
  { id: 3, name: 'Chinese', image: 'https://images.unsplash.com/photo-1741243412484-558eb91fe8c7?q=80&w=1080' },
  { id: 4, name: 'Desserts', image: 'https://images.unsplash.com/photo-1496890607984-d27fca8a68ad?q=80&w=1080' },
  { id: 5, name: 'Sushi', image: 'https://images.unsplash.com/photo-1579871494447-9811cf80d66c?q=80&w=1080' },
  { id: 6, name: 'Salads', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1080' },
];

export const restaurants = [
  { id: 1, name: 'The Gourmet Kitchen', cuisine: 'Italian, Mediterranean', rating: 4.8, reviews: 1200, deliveryTime: '25-35 min', priceRange: '$$$', isOpen: true, image: 'https://images.unsplash.com/photo-1687945512099-400cbe94460c?q=80&w=1080', discount: '20% OFF', featured: true },
  { id: 2, name: 'Burger Craft', cuisine: 'American, Fast Food', rating: 4.5, reviews: 850, deliveryTime: '15-25 min', priceRange: '$$', isOpen: true, image: 'https://images.unsplash.com/photo-1767065703793-7012f5fced19?q=80&w=1080', discount: 'FREE Delivery', featured: true },
  { id: 3, name: 'Asian Fusion', cuisine: 'Chinese, Thai', rating: 4.3, reviews: 500, deliveryTime: '30-40 min', priceRange: '$$', isOpen: false, image: 'https://images.unsplash.com/photo-1741243412484-558eb91fe8c7?q=80&w=1080', discount: null, featured: false },
  { id: 4, name: 'La Dolce Vita', cuisine: 'Bakery, Desserts', rating: 4.9, reviews: 2100, deliveryTime: '20-30 min', priceRange: '$$', isOpen: true, image: 'https://images.unsplash.com/photo-1496890607984-d27fca8a68ad?q=80&w=1080', discount: 'Buy 1 Get 1', featured: true },
];

export const menuItems = [
  { id: 101, restaurantId: 1, name: 'Truffle Mushroom Pizza', description: 'Fresh truffles, wild mushrooms, mozzarella, and truffle oil on a hand-tossed crust.', price: 24.99, category: 'Main Course', image: 'https://images.unsplash.com/photo-1743615357582-375c0400064d?q=80&w=1080', isVeg: true },
  { id: 102, restaurantId: 1, name: 'Burrata Salad', description: 'Creamy burrata, heirloom tomatoes, fresh pesto, and balsamic glaze.', price: 18.50, category: 'Starters', image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=1080', isVeg: true },
  { id: 103, restaurantId: 1, name: 'Grilled Salmon', description: 'Atlantic salmon fillet with lemon butter sauce, asparagus, and roasted potatoes.', price: 28.99, category: 'Main Course', image: 'https://images.unsplash.com/photo-1467003909585-2f8a72700288?q=80&w=1080', isVeg: false },
  { id: 104, restaurantId: 1, name: 'Tiramisu', description: 'Classic Italian dessert with espresso-soaked ladyfingers and mascarpone cream.', price: 12.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?q=80&w=1080', isVeg: true },
  { id: 105, restaurantId: 1, name: 'Bruschetta', description: 'Toasted ciabatta topped with fresh tomatoes, basil, garlic, and extra virgin olive oil.', price: 10.99, category: 'Starters', image: 'https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?q=80&w=1080', isVeg: true },
  { id: 106, restaurantId: 1, name: 'Sparkling Lemonade', description: 'Refreshing house-made lemonade with sparkling water and fresh mint.', price: 5.99, category: 'Beverages', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?q=80&w=1080', isVeg: true },
  { id: 201, restaurantId: 2, name: 'Signature Wagyu Burger', description: 'Premium Wagyu beef patty, aged cheddar, caramelized onions on a brioche bun.', price: 19.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1767065703793-7012f5fced19?q=80&w=1080', isVeg: false },
  { id: 202, restaurantId: 2, name: 'Classic Cheeseburger', description: 'Angus beef patty, American cheese, lettuce, tomato, pickles, and special sauce.', price: 14.99, category: 'Burgers', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=1080', isVeg: false },
  { id: 203, restaurantId: 2, name: 'Loaded Fries', description: 'Crispy golden fries topped with melted cheese, bacon bits, and sour cream.', price: 8.99, category: 'Starters', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?q=80&w=1080', isVeg: false },
  { id: 204, restaurantId: 2, name: 'Chocolate Milkshake', description: 'Thick and creamy chocolate milkshake with whipped cream and chocolate drizzle.', price: 7.99, category: 'Beverages', image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?q=80&w=1080', isVeg: true },
  { id: 301, restaurantId: 3, name: 'Kung Pao Chicken', description: 'Wok-fired chicken with peanuts, chili peppers, and Sichuan peppercorns.', price: 16.99, category: 'Main Course', image: 'https://images.unsplash.com/photo-1741243412484-558eb91fe8c7?q=80&w=1080', isVeg: false },
  { id: 302, restaurantId: 3, name: 'Vegetable Spring Rolls', description: 'Crispy spring rolls filled with mixed vegetables, served with sweet chili dip.', price: 9.99, category: 'Starters', image: 'https://images.unsplash.com/photo-1548507200-20c6de2c0a67?q=80&w=1080', isVeg: true },
  { id: 303, restaurantId: 3, name: 'Pad Thai', description: 'Classic Thai stir-fried rice noodles with shrimp, tofu, peanuts, and lime.', price: 15.99, category: 'Main Course', image: 'https://images.unsplash.com/photo-1559314809-0d155014e29e?q=80&w=1080', isVeg: false },
  { id: 401, restaurantId: 4, name: 'Red Velvet Cake', description: 'Moist red velvet layer cake with cream cheese frosting and white chocolate curls.', price: 8.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1496890607984-d27fca8a68ad?q=80&w=1080', isVeg: true },
  { id: 402, restaurantId: 4, name: 'Chocolate Lava Cake', description: 'Warm chocolate cake with a molten center, served with vanilla ice cream.', price: 11.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?q=80&w=1080', isVeg: true },
  { id: 403, restaurantId: 4, name: 'French Macarons', description: 'Assorted box of 6 delicate French macarons in seasonal flavors.', price: 14.99, category: 'Desserts', image: 'https://images.unsplash.com/photo-1569864358642-9d1684040f43?q=80&w=1080', isVeg: true },
  { id: 404, restaurantId: 4, name: 'Cappuccino', description: 'Rich espresso with steamed milk and a velvety foam layer.', price: 5.49, category: 'Beverages', image: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?q=80&w=1080', isVeg: true },
];

export const orders = [
  { id: 'ORD-7721', date: 'Feb 10, 2026', status: 'Delivered', total: 45.50, restaurant: 'The Gourmet Kitchen', items: ['Truffle Mushroom Pizza', 'Burrata Salad'] },
  { id: 'ORD-7722', date: 'Feb 11, 2026', status: 'On the way', total: 22.99, restaurant: 'Burger Craft', items: ['Signature Wagyu Burger'] },
  { id: 'ORD-7718', date: 'Feb 8, 2026', status: 'Delivered', total: 34.97, restaurant: 'La Dolce Vita', items: ['Red Velvet Cake', 'Chocolate Lava Cake', 'Cappuccino'] },
];
