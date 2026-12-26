
import spiceGarden from './assets/restaurants/spice-garden.jpg';
import dragonWok from './assets/restaurants/dragon-wok.jpeg';
import bellaItalia from './assets/restaurants/bella-italia.jpeg';
import burgerHouse from './assets/restaurants/burger-house.jpeg';
import sweetTreats from './assets/restaurants/sweet-treats.jpeg';
import southSpice from './assets/restaurants/south-spice.jpeg';

const restaurantsData = [
  {
    id: 1,
    name: 'Spice Garden',
    cuisine: 'Indian',
    rating: 4.8,
    deliveryTime: '25–30 min',
    image: spiceGarden,
    menu: [
      { id: 1, name: 'Chicken Biryani', price: 220 },
      { id: 2, name: 'Paneer Butter Masala', price: 180 },
      { id: 3, name: 'Butter Naan', price: 40 },
      { id: 4, name: 'Veg Fried Rice', price: 150 },
    ],
  },
  {
    id: 2,
    name: 'Dragon Wok',
    cuisine: 'Chinese',
    rating: 4.6,
    deliveryTime: '30–35 min',
    image: dragonWok,
    menu: [
      { id: 1, name: 'Veg Noodles', price: 140 },
      { id: 2, name: 'Chicken Fried Rice', price: 190 },
      { id: 3, name: 'Gobi Manchurian', price: 130 },
    ],
  },
  {
    id: 3,
    name: 'Bella Italia',
    cuisine: 'Italian',
    rating: 4.7,
    deliveryTime: '20–25 min',
    image: bellaItalia,
    menu: [
      { id: 1, name: 'Margherita Pizza', price: 250 },
      { id: 2, name: 'White Sauce Pasta', price: 220 },
      { id: 3, name: 'Garlic Bread', price: 120 },
    ],
  },
  {
    id: 4,
    name: 'Burger House',
    cuisine: 'Fast Food',
    rating: 4.5,
    deliveryTime: '15–20 min',
    image: burgerHouse,
    menu: [
      { id: 1, name: 'Classic Burger', price: 120 },
      { id: 2, name: 'Cheese Burger', price: 160 },
      { id: 3, name: 'French Fries', price: 90 },
    ],
  },
  {
    id: 5,
    name: 'Sweet Treats',
    cuisine: 'Desserts',
    rating: 4.9,
    deliveryTime: '20–25 min',
    image: sweetTreats,
    menu: [
      { id: 1, name: 'Chocolate Cake', price: 120 },
      { id: 2, name: 'Brownie', price: 100 },
      { id: 3, name: 'Ice Cream', price: 80 },
    ],
  },
  {
    id: 6,
    name: 'South Spice',
    cuisine: 'Indian',
    rating: 4.7,
    deliveryTime: '20–30 min',
    image: southSpice,
    menu: [
      { id: 1, name: 'Masala Dosa', price: 90 },
      { id: 2, name: 'Idli (2 pcs)', price: 40 },
      { id: 3, name: 'Pongal', price: 70 },
    ],
  },
];

export default restaurantsData;
