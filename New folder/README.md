# E‑commerce site with Admin panel & Firebase

A React e‑commerce storefront with Firebase Authentication and an admin panel where admins can create, edit, and delete products.

## Features

- **Storefront**: Home, Shop, product detail, cart (client-side).
- **Auth**: Sign up / Sign in with Firebase Auth.
- **Admin panel** (protected): Only users whose email is in the admin list can access `/admin`.
  - **Products**: List all products, create, update, delete.
  - **Product form**: Name, description, price, image (upload to Firebase Storage).

## Setup

### 1. Firebase project

1. Go to [Firebase Console](https://console.firebase.google.com/) and create a project (or use an existing one).
2. Enable **Authentication** → **Sign-in method** → **Email/Password**.
3. Create a **Firestore Database** (start in test mode for development; add security rules before production).
4. Create **Storage** and leave rules as needed for uploads (e.g. authenticated users only for `products/`).
5. In Project settings → General, copy your app’s config (apiKey, authDomain, projectId, storageBucket, messagingSenderId, appId).

### 2. Env variables

Copy the example env file and fill in your Firebase config:

```bash
cp .env.example .env
```

Edit `.env`:

- `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID` from Firebase.
- `VITE_ADMIN_EMAILS`: comma-separated list of admin emails, e.g. `admin@example.com,other@example.com`. Only these users can open `/admin`.

### 3. Firestore index (if needed)

If the app asks for a composite index when loading the products list, open the link in the error message to create it in the Firebase Console. Alternatively, add an index on the `products` collection for `createdAt` (descending).

### 4. Install and run

```bash
npm install
npm run dev
```

Open the URL shown (e.g. `http://localhost:5173`).

- **Store**: `/`, `/shop`, `/product/:id`, `/cart`, `/login`, `/signup`.
- **Admin**: `/admin` (must be signed in with an email in `VITE_ADMIN_EMAILS`). From there: Dashboard, Products list, Add product, Edit product.

## Scripts

- `npm run dev` – start dev server
- `npm run build` – production build
- `npm run preview` – preview production build

## Security note

Before going to production:

- Set Firestore and Storage security rules (e.g. allow read for products for everyone, write only for authenticated admins).
- Do not rely only on `VITE_ADMIN_EMAILS` for security; enforce admin checks in Firestore/Storage rules or a backend.
