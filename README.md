# Food Shopping App

This is my INFO6250 **Final Project**, built with **React + Vite** on the front end and **Express + Node.js** on the back end.  
It is a single-page application (SPA) with custom client-side page state control (no routing libraries), persistent sessions, and RESTful APIs.

---

## 🔧 How to run

> This project is structured to meet the requirement that `npm start` serves both the **built front end** and the **backend services**.

```bash
# Step 1: Install all dependencies
npm install

# Step 2: Build the front-end React SPA
npm run build

# Step 3: Start the Express server (serves dist/ + APIs)
npm start
```

Access your app at:  http://localhost:3000

---

## ✨ Features

### 👤 User Role
- Register and login with a valid username (must not be already registered)
- View the product list with name, price, and image
- Add or remove products from cart
- View current cart items and quantities
- Checkout to clear all cart items
- See recommended products based on availability

### 🛠️ Admin Role
- Login with username: `admin`
- Access admin panel to add new products (name + price)
- Products added by admin are immediately visible to all users
- Admin has no cart (only product management view)

## Testing User Roles

| Username      | Role  | Description                               |
|---------------|-------|-------------------------------------------|
|    `admin`    | Admin | Access admin panel to add products        |
|valid usernames| User  | Can browse, add to cart, and checkout     |
|     `dog`     | Denied| Explicitly blocked by server for auth     |

---

## Bounus Point
✅ **Additional HTTP methods**: 7 RestFul API in server.js
✅ **Different authorization levels**: Regular users, Admin (`admin`), Banned user (`dog`)
✅ **Using state manage pages**: Page views managed via useState without routing libraries
✅ **Deeplink handling back button**: Hash-based deep linking and popstate handled correctly
✅ **Excellent architecture**: Frontend and backend both follow MVC with well-separated views, controllers, and models


## 📁 Project Structure

```
project/
├── server.js              # Starts Express server
├── product-model.js       # In-memory product store
├── sessions.js            # Session management
├── userlist.js            # Registration and user validation
├── services.js            # Front-end fetch wrappers
├── constants.js           # Shared constants
├── components/
│   ├── App.jsx            # Main app logic
│   ├── LoginForm.jsx, Controls.jsx, Cart.jsx, ProductList.jsx
│   ├── Admin.jsx, ProductItem.jsx, Status.jsx, Loading.jsx
├── main.jsx               # React root
├── index.css + others     # CSS split by UI role
```

---


## 📸 Media and Licensing

- Home page images are from `https://unsplash.com`, including avacado.jpg, cake.jpg, icecream.jpg, pizza.jpg, salad.jpg, steak.jpg.
- New items images from`http://placehold.co` (free service)
- No external media, fonts, or icons used beyond base React/Vite packages

---

## 🧑‍💻 Developer Info

- **Name**: Yan Qin
- **Course**: INFO6250 Web Development Tools and Methods

