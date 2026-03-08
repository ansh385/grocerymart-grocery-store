/**
 * GroceryMart — Central Image Registry
 * All images sourced from Unsplash (free to use).
 * Same names used consistently across every HTML page.
 */
const IMAGES = {
  /* ── Hero ───────────────────────────────── */
  hero_main: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=1600&q=85',
  hero_avatar: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80',

  /* ── Categories ─────────────────────────── */
  cat_vegetables: 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700&q=80',
  cat_fruits: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=700&q=80',
  cat_dairy: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=700&q=80',
  cat_grains: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=700&q=80',
  cat_snacks: 'https://images.unsplash.com/photo-1532634922-8fe0b757fb13?w=700&q=80',
  cat_beverages: 'https://images.unsplash.com/photo-1544145945-f90425340c7e?w=700&q=80',

  /* ── Products ───────────────────────────── */
  prod_tomato: 'https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=700&q=80',
  prod_broccoli: 'https://images.unsplash.com/photo-1459411621453-7b03977f4bfc?w=700&q=80',
  prod_milk: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=700&q=80',
  prod_apple: 'https://images.unsplash.com/photo-1567306226416-28f0efdc88ce?w=700&q=80',
  prod_eggs: 'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=700&q=80',
  prod_lemon: 'https://images.unsplash.com/photo-1590502593747-42a996133562?w=700&q=80',
  prod_corn: 'https://images.unsplash.com/photo-1551754655-cd27e38d2076?w=700&q=80',
  prod_spinach: 'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=700&q=80',

  /* ── Promo / Banners ────────────────────── */
  promo_veggies: 'https://images.unsplash.com/photo-1488459716781-31db52582fe9?w=900&q=85',
  promo_basket: 'https://images.unsplash.com/photo-1610348725531-843dff563e2c?w=900&q=85',

  /* ── Testimonials / Avatars ─────────────── */
  avatar_priya: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=120&q=80',
  avatar_rahul: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=120&q=80',
  avatar_ananya: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=120&q=80',
  avatar_sneha: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=120&q=80',
  avatar_vivek: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=120&q=80',
  avatar_neha: 'https://images.unsplash.com/photo-1489424731084-a5d8b2a2cf85?w=120&q=80',

  /* ── Product detail thumbs ──────────────── */
  thumb_tomato_1: 'https://images.unsplash.com/photo-1546470427-e26264be0b0d?w=700&q=80',
  thumb_tomato_2: 'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=700&q=80',
  thumb_tomato_3: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=700&q=80',

  /* ── Contact / Map ──────────────────────── */
  contact_city: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800&q=80',

  /* ── Fallback ───────────────────────────── */
  fallback: 'https://images.unsplash.com/photo-1542838132-92c53300491e?w=700&q=80',
};

/* Product catalogue — single source of truth */
const PRODUCTS = [
  { id: 'tomato', name: 'Heirloom Cherry Tomatoes', price: 40, orig: 55, img: IMAGES.prod_tomato, cat: 'Vegetables', tag: 'organic', rating: 4.9, reviews: 124, unit: 'per kg', desc: 'Hand-picked from Nashik farms. Naturally sweet, bursting with lycopene, no pesticides.' },
  { id: 'broccoli', name: 'Crown Broccoli, Organic', price: 60, orig: null, img: IMAGES.prod_broccoli, cat: 'Vegetables', tag: 'fresh', rating: 4.7, reviews: 87, unit: 'per kg', desc: 'Dense crowns from certified organic farms in Ooty. Cut and delivered the same morning.' },
  { id: 'milk', name: 'Full Cream Organic Milk', price: 28, orig: null, img: IMAGES.prod_milk, cat: 'Dairy', tag: 'organic', rating: 4.9, reviews: 256, unit: '500 ml', desc: 'A2 milk from Gir cows. No preservatives, no hormones. Pasteurised and chilled.' },
  { id: 'apple', name: 'Himachal Fuji Apples', price: 160, orig: 200, img: IMAGES.prod_apple, cat: 'Fruits', tag: 'sale', rating: 4.8, reviews: 198, unit: 'per kg', desc: 'Grown at 8,000 ft in Himachal Pradesh. Extra large, naturally sweet with a crunch.' },
  { id: 'eggs', name: 'Free-Range Brown Eggs', price: 75, orig: null, img: IMAGES.prod_eggs, cat: 'Eggs', tag: 'fresh', rating: 5.0, reviews: 312, unit: '12 pieces', desc: 'Collected daily from hens on open pastures in Pune. Rich golden yolks, no antibiotics.' },
  { id: 'lemon', name: 'Seedless Kagzi Lemons', price: 20, orig: null, img: IMAGES.prod_lemon, cat: 'Fruits', tag: null, rating: 4.6, reviews: 78, unit: '6 pieces', desc: 'Thin-skinned, highly juicy lemons from Vidarbha. Perfect for cooking and nimbu pani.' },
  { id: 'corn', name: 'Baby Sweet Corn, Fresh', price: 25, orig: null, img: IMAGES.prod_corn, cat: 'Vegetables', tag: 'new', rating: 4.9, reviews: 94, unit: 'per piece', desc: 'Sweet and tender, freshly harvested. Great for stir-fries, soups and evening snacks.' },
  { id: 'spinach', name: 'Tender Baby Spinach', price: 35, orig: null, img: IMAGES.prod_spinach, cat: 'Vegetables', tag: 'organic', rating: 4.8, reviews: 166, unit: '250 g pack', desc: 'Young leaves from pesticide-free farms. Triple-washed, ready to eat straight from pack.' },
];
