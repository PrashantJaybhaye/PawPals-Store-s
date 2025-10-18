import { collection, addDoc, getDocs } from 'firebase/firestore';
import { db } from './firebase';

export const sampleProducts = [
  {
    name: 'Premium Dog Food',
    description: 'High-quality nutrition for adult dogs. Rich in protein and essential vitamins.',
    price: 49.99,
    category: 'Dog Food',
    imageUrl: 'https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=500&q=80',
    stock: 50,
    rating: 4.8
  },
  {
    name: 'Cat Scratching Post',
    description: 'Durable sisal rope scratching post to keep your cat entertained and claws healthy.',
    price: 34.99,
    category: 'Cat Toys',
    imageUrl: 'https://images.unsplash.com/photo-1545249390-6bdfa286032f?auto=format&fit=crop&w=500&q=80',
    stock: 30,
    rating: 4.5
  },
  {
    name: 'Interactive Dog Toy',
    description: 'Keep your dog mentally stimulated with this puzzle toy. Great for training.',
    price: 24.99,
    category: 'Dog Toys',
    imageUrl: 'https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=500&q=80',
    stock: 45,
    rating: 4.7
  },
  {
    name: 'Cat Litter Box',
    description: 'Self-cleaning litter box with odor control. Easy to maintain and clean.',
    price: 89.99,
    category: 'Cat Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=500&q=80',
    stock: 20,
    rating: 4.6
  },
  {
    name: 'Dog Leash & Collar Set',
    description: 'Comfortable and durable leash and collar set. Available in multiple colors.',
    price: 19.99,
    category: 'Dog Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=500&q=80',
    stock: 60,
    rating: 4.4
  },
  {
    name: 'Cat Food - Salmon Flavor',
    description: 'Delicious salmon-flavored wet food. Perfect for picky eaters.',
    price: 29.99,
    category: 'Cat Food',
    imageUrl: 'https://images.unsplash.com/photo-1574158622682-e40e69881006?auto=format&fit=crop&w=500&q=80',
    stock: 40,
    rating: 4.9
  },
  {
    name: 'Pet Carrier',
    description: 'Airline-approved pet carrier. Comfortable and secure for travel.',
    price: 54.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1548199973-03cce0bbc87b?auto=format&fit=crop&w=500&q=80',
    stock: 25,
    rating: 4.5
  },
  {
    name: 'Dog Bed - Large',
    description: 'Orthopedic memory foam dog bed. Perfect for large breeds.',
    price: 79.99,
    category: 'Dog Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=500&q=80',
    stock: 15,
    rating: 4.8
  },
  {
    name: 'Cat Feather Wand',
    description: 'Interactive feather toy to engage your cat in playful exercise.',
    price: 12.99,
    category: 'Cat Toys',
    imageUrl: 'https://images.unsplash.com/photo-1529257414772-1960b7bea4eb?auto=format&fit=crop&w=500&q=80',
    stock: 70,
    rating: 4.3
  },
  {
    name: 'Dog Treats - Chicken',
    description: 'Healthy training treats made with real chicken. Low calorie.',
    price: 14.99,
    category: 'Dog Food',
    imageUrl: 'https://images.unsplash.com/photo-1623387641168-d9803ddd3f35?auto=format&fit=crop&w=500&q=80',
    stock: 80,
    rating: 4.7
  },
  {
    name: 'Pet Water Fountain',
    description: 'Automatic water fountain with filter. Encourages pets to drink more water.',
    price: 44.99,
    category: 'Accessories',
    imageUrl: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?auto=format&fit=crop&w=500&q=80',
    stock: 35,
    rating: 4.6
  },
  {
    name: 'Cat Tunnel Toy',
    description: 'Collapsible play tunnel with hanging toys. Hours of entertainment.',
    price: 22.99,
    category: 'Cat Toys',
    imageUrl: 'https://images.unsplash.com/photo-1573865526739-10c1d3a1f0cc?auto=format&fit=crop&w=500&q=80',
    stock: 40,
    rating: 4.5
  }
];

export const seedProducts = async () => {
  try {
    const productsRef = collection(db, 'products');
    const snapshot = await getDocs(productsRef);
    
    // Only seed if collection is empty
    if (snapshot.empty) {
      console.log('Seeding products...');
      for (const product of sampleProducts) {
        await addDoc(productsRef, product);
      }
      console.log('Products seeded successfully!');
      return true;
    } else {
      console.log('Products already exist, skipping seed.');
      return false;
    }
  } catch (error) {
    console.error('Error seeding products:', error);
    throw error;
  }
};
