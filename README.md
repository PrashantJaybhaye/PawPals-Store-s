# 🐾 PetShop - Ecommerce Store

A complete MVP ecommerce store for pet products built with Next.js, Firebase Authentication, and Firestore.

## ✨ Features

- 🔐 **Firebase Authentication** - User signup and login
- 🛍️ **Product Catalog** - Browse pet products with images and details
- 🔍 **Search Functionality** - Search products by name, description, or category
- 🏷️ **Category Filtering** - Filter products by category
- 🛒 **Shopping Cart** - Add, remove, and update quantities
- 💳 **Checkout Process** - Complete checkout flow with order summary
- 📱 **Responsive Design** - Mobile-friendly interface
- 🎨 **Modern UI** - Beautiful design with Tailwind CSS and Lucide icons
- 🔥 **Firestore Database** - Real-time product data storage
- 📦 **Auto-seeding** - Automatically populates sample products

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ installed
- Firebase account (free tier works fine)

### Installation

1. **Clone and install dependencies:**

```bash
npm install
```

2. **Set up Firebase:**

   - Go to [Firebase Console](https://console.firebase.google.com/)
   - Create a new project
   - Enable **Authentication** (Email/Password provider)
   - Enable **Firestore Database** (Start in test mode for development)
   - Get your Firebase config from Project Settings

3. **Configure environment variables:**

   Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key_here
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_auth_domain_here
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id_here
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_storage_bucket_here
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_messaging_sender_id_here
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id_here
```

   See `firebase-config-example.txt` for detailed instructions.

4. **Run the development server:**

```bash
npm run dev
```

5. **Open your browser:**

   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
ecommerce/
├── app/
│   ├── cart/              # Shopping cart page
│   ├── checkout/          # Checkout page
│   ├── login/             # Login page
│   ├── signup/            # Signup page
│   ├── product/[id]/      # Product detail page
│   ├── layout.tsx         # Root layout with providers
│   └── page.tsx           # Home page with product listing
├── components/
│   ├── Navbar.tsx         # Navigation bar
│   ├── ProductCard.tsx    # Product card component
│   ├── SearchBar.tsx      # Search input component
│   └── CategoryFilter.tsx # Category filter buttons
├── contexts/
│   ├── AuthContext.tsx    # Authentication context
│   └── CartContext.tsx    # Shopping cart context
├── lib/
│   ├── firebase.ts        # Firebase configuration
│   └── seedProducts.ts    # Sample product data
└── types/
    └── index.ts           # TypeScript interfaces
```

## 🎯 Features Overview

### Authentication
- User registration with email/password
- Login/logout functionality
- Protected routes and user state management

### Product Management
- 12 pre-loaded sample pet products
- Product categories (Dog Food, Cat Food, Toys, Accessories)
- Stock management
- Product ratings

### Shopping Experience
- Real-time search across product names, descriptions, and categories
- Category-based filtering
- Add to cart with quantity selection
- Cart persistence using localStorage
- Product detail pages with full information

### Checkout
- Complete checkout form
- Order summary
- Simulated payment processing
- Order confirmation

## 🛠️ Technologies Used

- **Next.js 15** - React framework with App Router
- **React 19** - UI library
- **TypeScript** - Type safety
- **Tailwind CSS 4** - Styling
- **Firebase 11** - Authentication and Firestore
- **Lucide React** - Icons
- **Context API** - State management

## 📝 Usage

1. **Browse Products:** View all products on the home page
2. **Search:** Use the search bar to find specific products
3. **Filter:** Click category buttons to filter by product type
4. **View Details:** Click any product to see full details
5. **Add to Cart:** Click "Add to Cart" on any product
6. **Manage Cart:** Adjust quantities or remove items in the cart
7. **Checkout:** Complete the checkout process (demo mode)
8. **Authentication:** Sign up or login to access full features

## 🔒 Firebase Security

For production, update your Firestore security rules:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /products/{product} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```

## 📦 Build for Production

```bash
npm run build
npm start
```

## 🤝 Contributing

This is an MVP project. Feel free to extend it with:
- User profiles
- Order history
- Product reviews
- Admin dashboard
- Payment gateway integration
- Email notifications

## 📄 License

MIT License - feel free to use this project for learning or as a starting point for your own ecommerce store!
