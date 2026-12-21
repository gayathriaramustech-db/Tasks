# FoodieHub — Online Food Ordering Website

FoodieHub is a modern, responsive food delivery web application inspired by Swiggy and Zomato, built entirely with **HTML5**, **CSS3**, and **Vanilla JavaScript** using browser `localStorage` and `sessionStorage` for persistence.

## Features

- **Home Page (`index.html`)**: Hero search with delivery location and dish lookup, 8 clickable food categories (Pizza, Burgers, Biryani, Chinese, Desserts, South Indian, North Indian, Ice Cream), popular restaurant cards, About Us section, and interactive footer modals.
- **Sign Up (`signup.html`)**: Full validation (required fields, email format, 10+ digit phone number, minimum 8-character password, matching confirm password), show/hide password toggles, duplicate email prevention, and redirect to Login.
- **Login (`login.html`)**: Credential verification against `localStorage`, Remember Me persistence (`localStorage` vs. `sessionStorage`), interactive Forgot Password reset modal, and logged-in navbar profile state.
- **Restaurant Listing (`restaurants.html`)**: Search by restaurant name, cuisine, or dish; filter by cuisine and minimum star rating; sort by rating or delivery time; and empty-state reset handling.
- **Restaurant Menu (`restaurant-details.html`)**: Full restaurant info banner, category tabs (`All`, `Recommended`, `Starters`, `Main Course`, `Biryani`, `Desserts`, `Beverages`), Veg/Non-Veg badges, live `ADD` / `- qty +` cart controls, and sticky cart summary bar.
- **Shopping Cart & Checkout (`cart.html`)**: Quantity adjustment, item removal, subtotal, delivery fee (free above ₹500), 5% GST tax calculation, login check before placing an order, unique Order ID generation (`FH-XXXXXX`), and order confirmation screen.
- **User Profile (`profile.html`)**: View and update account details, inspect order history with itemized breakdowns, and log out.

## Project Structure

```text
foodiehub/
├── index.html
├── login.html
├── signup.html
├── restaurants.html
├── restaurant-details.html
├── cart.html
├── profile.html
├── css/
│   ├── style.css
│   ├── auth.css
│   └── restaurant.css
├── js/
│   ├── main.js
│   ├── auth.js
│   ├── restaurants.js
│   ├── cart.js
│   └── profile.js
├── images/
└── README.md
```

## How to Run with VS Code Live Server

1. Open the `foodiehub` folder in **Visual Studio Code** (`File` -> `Open Folder...` -> select `foodiehub`).
2. Install the **Live Server** extension (by Ritwick Dey) from the VS Code Extensions Marketplace if not already installed.
3. Open `index.html` in VS Code.
4. Click **Go Live** in the bottom-right status bar (or right-click `index.html` and choose **Open with Live Server**).
5. Your browser will open at `http://127.0.0.1:5500/index.html` where you can test the full user journey from Sign Up through Order History and Logout.
