/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Dish, ValueProposition, Review, GalleryItem } from './types';

// Let's import the compiled images statically to ensure Vite bundles and hashes them correctly
// @ts-ignore
import heroParanthaPath from './assets/images/hero_parantha_1780077181512.png';
// @ts-ignore
import restaurantExteriorPath from './assets/images/restaurant_exterior_real_1780161401307.png';
// @ts-ignore
import dalMakhaniPath from './assets/images/dal_makhani_1780077227946.png';
// @ts-ignore
import cheeseParanthaPath from './assets/images/cheese_parantha_1780077245187.png';

export const HERO_IMAGE = heroParanthaPath;
export const STOREFRONT_IMAGE = restaurantExteriorPath;

export const DISHES: Dish[] = [
  {
    id: 'aloo-paneer',
    name: 'Aloo Paneer Parantha',
    description: 'Generously stuffed with premium fresh paneer, seasoned boiled potatoes, and secret Punjabi spices, cooked with pure ghee to crisp golden perfection.',
    category: 'parantha',
    price: 110,
    image: heroParanthaPath, // Using the gorgeous master parantha photo
    popular: true,
    spicyLevel: 1,
  },
  {
    id: 'onion-cheese',
    name: 'Onion Cheese Parantha',
    description: 'A modern crowd favorite loaded with finely sliced red onions, green chilies, and a rich, gooey blend of melted cheese that gives a beautiful stretchy cheese-pull.',
    category: 'parantha',
    price: 130,
    image: cheeseParanthaPath, // Using the beautiful cheese pull photo
    popular: true,
    spicyLevel: 2,
  },
  {
    id: 'amritsari-gobhi',
    name: 'Amritsari Gobhi Parantha',
    description: 'Authentic Punjabi highway-style flatbread heavily stuffed with spiced minced cauliflower, ginger-green chili crush, and fresh roasted coriander seeds, roasted crisp with pure ghee on high-heat tawa.',
    category: 'parantha',
    price: 100,
    image: heroParanthaPath, // Beautiful rustic parantha representation
    popular: false,
    spicyLevel: 1,
  },
  {
    id: 'dal-makhani',
    name: 'Dal Makhani',
    description: 'Our pride and joy: whole black lentils and red kidney beans slow-cooked overnight with butter, rich cream, and wood-fire smokiness.',
    category: 'curry',
    price: 140,
    image: dalMakhaniPath, // Using the incredible dal makhani photo
    popular: true,
    spicyLevel: 1,
  },
  {
    id: 'punjabi-chole',
    name: 'Punjabi Chole Masala',
    description: 'Spicy, tangy dark chickpea curry cooked with roasted cumin, tea-infusion, dried mango dust, and a sizzling tadka of green chilies.',
    category: 'curry',
    price: 110,
    image: dalMakhaniPath, // fallback beautiful bowl curry
    popular: false,
    spicyLevel: 3,
  },
  {
    id: 'creamy-lassi',
    name: 'Traditional Tall Sweet Lassi (Malai Maar Ke)',
    description: 'Thick, hand-churned traditional Punjabi sweet sweet yogurt shake topped with an extra-generous heavy layer of malai cream, cardamoms, and saffron hint, served chilled.',
    category: 'beverage',
    price: 80,
    image: cheeseParanthaPath, // We will pair it beautifully with our custom menu item
    popular: false,
  }
];

export const VALUE_PROPS: ValueProposition[] = [
  {
    id: 'fresh',
    title: 'Fresh Ingredients',
    description: 'We source daily fresh paneer, hand-picked onions, and premium whole wheat flour to cook every single plate from scratch.',
    iconName: 'Sparkles',
  },
  {
    id: 'homestyle',
    title: 'Homemade Taste',
    description: 'Our secret spice mixtures and meticulous griddle cooking ensure that rich, authentic taste that reminds you of home.',
    iconName: 'Heart',
  },
  {
    id: 'affordable',
    title: 'Affordable Pricing',
    description: 'Tummy-filling comfort food that is soft on the wallet. Delicious homestyle paranthas made accessible to everyone in Hyderabad.',
    iconName: 'Coins',
  },
  {
    id: 'hygiene',
    title: 'Hygienic Preparation',
    description: 'Strict hygiene protocols in our kitchen, with purified water, fresh utensils, and top-tier cleanliness for total peace of mind.',
    iconName: 'ShieldCheck',
  },
  {
    id: 'quick',
    title: 'Quick Service',
    description: 'Watch your parantha go from raw dough to steaming hot on your plate within minutes. Piping hot, straight off the tawa.',
    iconName: 'Zap',
  },
  {
    id: 'family',
    title: 'Family Friendly',
    description: 'A cozy, clean seating area fit for solo diners, groups of college friends, and weekend family get-togethers.',
    iconName: 'Users',
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev1',
    name: 'Pavan Nagireddy',
    rating: 5,
    text: 'Best Aloo Paneer Parantha in Hyderabad, hands down! It is huge, loaded with butter, and served piping hot with flavorful green chutney and fresh curd. Extremely pocket-friendly and pure taste.',
    date: 'May 2026',
    avatar: 'PN',
    verified: true,
  },
  {
    id: 'rev2',
    name: 'Aditya Sen',
    rating: 5,
    text: 'Being a North Indian living in Hyderabad, finding authentic paranthas was a challenge until I found Just Parantha in Road No. 12 Banjara Hills. Their Dal Makhani has a real smoky flavor, and the Onion Cheese Parantha is incredible!',
    date: 'April 2026',
    avatar: 'AS',
    verified: true,
  },
  {
    id: 'rev3',
    name: 'Kshitij Sharma',
    rating: 5,
    text: 'Excellent roadside dhaba setup. The paranthes are extremely heavy and full of stuffing. Clean kitchen, prompt service, and the butter flavor is out of this world. Highly recommend the Amritsari Gobhi Parantha!',
    date: 'May 2026',
    avatar: 'KS',
    verified: true,
  },
  {
    id: 'rev4',
    name: 'Sneha Reddy',
    rating: 4,
    text: 'Amazing value for money! Their half plate Dal Makhani with some hot butter paranthas makes the ultimate comfort meal after a long workday. Located right on Road No. 12.',
    date: 'March 2026',
    avatar: 'SR',
    verified: true,
  },
  {
    id: 'rev5',
    name: 'Vikram Singh',
    rating: 5,
    text: 'Reminds me of Murthal dhabas! Stuffed Aloo, Paneer, and Cheese inside crispy paranthas. The traditional sweet lassi is also super thick and satisfying. 10/10 for food quality and homestyle cooking style.',
    date: 'April 2026',
    avatar: 'VS',
    verified: true,
  },
  {
    id: 'rev6',
    name: 'Manish Gupta',
    rating: 5,
    text: 'A cozy roadside eating spot with super quick service. They make paranthas right in front of you. Extremely hygienic compared to other local stalls. Stays crowded in the evening, which proves its popularity!',
    date: 'May 2026',
    avatar: 'MG',
    verified: true,
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal1',
    title: 'Ghee Stuffed Paranthas with Chutney',
    category: 'food',
    image: heroParanthaPath,
  },
  {
    id: 'gal2',
    title: 'Rich, Creamy Dal Makhani Single Plate',
    category: 'food',
    image: dalMakhaniPath,
  },
  {
    id: 'gal3',
    title: 'Our Clean and Modern Facade at Road 12',
    category: 'ambience',
    image: restaurantExteriorPath,
  },
  {
    id: 'gal4',
    title: 'Delicious Stretchy Onion Cheese Parantha',
    category: 'food',
    image: cheeseParanthaPath,
  },
];
