/* ==========================================================================
   FoodieHub - Core Shared Utilities, Navbar, Cart Helpers & Home Page Logic
   File: js/main.js
   ========================================================================== */

(function () {
  "use strict";

  // Storage keys used across the application
  const STORAGE_KEYS = {
    USERS: "foodiehub_users",
    SESSION: "foodiehub_session",
    CART: "foodiehub_cart",
    ORDERS: "foodiehub_orders",
    LOCATION: "foodiehub_location"
  };

  // Food categories displayed on the Home page
  const FOOD_CATEGORIES = [
    { name: "Pizza", image: "images/pizza.jpg", fallback: "images/hero-food.jpg" },
    { name: "Burgers", image: "images/burger.jpg", fallback: "images/hero-food.jpg" },
    { name: "Biryani", image: "images/biryani.jpg", fallback: "images/hero-food.jpg" },
    {
      name: "Chinese",
      image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
      fallback: "images/starters.jpg"
    },
    { name: "Desserts", image: "images/desserts.jpg", fallback: "images/hero-food.jpg" },
    {
      name: "South Indian",
      image: "https://images.unsplash.com/photo-1694849789325-914b71ab4075?auto=format&fit=crop&w=800&q=80",
      fallback: "images/north-indian.jpg"
    },
    { name: "North Indian", image: "images/north-indian.jpg", fallback: "images/hero-food.jpg" },
    {
      name: "Ice Cream",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
      fallback: "images/desserts.jpg"
    }
  ];

  /**
   * Safely parse JSON from localStorage or sessionStorage.
   */
  function readStorage(storage, key, fallback) {
    try {
      const raw = storage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  /**
   * Retrieve all registered users from localStorage.
   */
  function getUsers() {
    return readStorage(localStorage, STORAGE_KEYS.USERS, []);
  }

  /**
   * Save the updated users array back to localStorage.
   */
  function saveUsers(users) {
    localStorage.setItem(STORAGE_KEYS.USERS, JSON.stringify(users));
  }

  /**
   * Retrieve the currently logged-in user from localStorage or sessionStorage.
   */
  function getCurrentUser() {
    const persistentUser = readStorage(localStorage, STORAGE_KEYS.SESSION, null);
    if (persistentUser) {
      return persistentUser;
    }
    return readStorage(sessionStorage, STORAGE_KEYS.SESSION, null);
  }

  /**
   * Save the active user session in localStorage (Remember Me) or sessionStorage.
   */
  function setCurrentUser(user, rememberMe) {
    const sessionUser = {
      id: user.id,
      fullName: user.fullName,
      email: user.email,
      phone: user.phone,
      address: user.address || ""
    };

    // Clear both storages first to prevent stale session conflicts
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);

    if (rememberMe) {
      localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
    } else {
      sessionStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionUser));
    }
  }

  /**
   * Update the active session user details without changing persistence type.
   */
  function refreshCurrentUserSession(updatedUser) {
    const isPersistent = Boolean(localStorage.getItem(STORAGE_KEYS.SESSION));
    setCurrentUser(updatedUser, isPersistent);
  }

  /**
   * Log out the current user and clear session storage.
   */
  function logoutUser() {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
    sessionStorage.removeItem(STORAGE_KEYS.SESSION);
    updateNavbarAuth();
    showToast("You have been logged out.", "success");
  }

  /**
   * Retrieve shopping cart items from localStorage.
   */
  function getCart() {
    return readStorage(localStorage, STORAGE_KEYS.CART, []);
  }

  /**
   * Persist shopping cart items to localStorage and refresh navbar count.
   */
  function saveCart(cart) {
    localStorage.setItem(STORAGE_KEYS.CART, JSON.stringify(cart));
    updateNavbarCartCount();
  }

  /**
   * Calculate total quantity of items currently in the cart.
   */
  function getCartCount() {
    const cart = getCart();
    return cart.reduce(function (total, item) {
      return total + item.quantity;
    }, 0);
  }

  /**
   * Add a menu item to the cart or increment its quantity if already added.
   */
  function addToCart(item) {
    const cart = getCart();
    const existingItem = cart.find(function (cartItem) {
      return cartItem.id === item.id;
    });

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({
        id: item.id,
        name: item.name,
        price: item.price,
        image: item.image,
        restaurantId: item.restaurantId,
        restaurantName: item.restaurantName,
        quantity: 1
      });
    }

    saveCart(cart);
    showToast(item.name + " added to cart", "success");
    return cart;
  }

  /**
   * Increase or decrease an item's quantity in the cart; removes if quantity reaches 0.
   */
  function updateCartQuantity(itemId, delta) {
    let cart = getCart();
    cart = cart
      .map(function (item) {
        if (item.id === itemId) {
          return Object.assign({}, item, { quantity: item.quantity + delta });
        }
        return item;
      })
      .filter(function (item) {
        return item.quantity > 0;
      });

    saveCart(cart);
    return cart;
  }

  /**
   * Remove a specific item completely from the cart.
   */
  function removeFromCart(itemId) {
    const cart = getCart().filter(function (item) {
      return item.id !== itemId;
    });
    saveCart(cart);
    return cart;
  }

  /**
   * Retrieve all stored orders from localStorage.
   */
  function getOrders() {
    return readStorage(localStorage, STORAGE_KEYS.ORDERS, []);
  }

  /**
   * Save a new placed order at the beginning of order history.
   */
  function saveOrder(order) {
    const orders = getOrders();
    orders.unshift(order);
    localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
  }

  /**
   * Format numbers cleanly in Indian Rupees (e.g. ₹299).
   */
  function formatPrice(amount) {
    return "₹" + Math.round(Number(amount));
  }

  /**
   * Display a temporary floating toast notification.
   */
  function showToast(message, type) {
    let container = document.getElementById("toast-container");
    if (!container) {
      container = document.createElement("div");
      container.id = "toast-container";
      container.className = "toast-container";
      document.body.appendChild(container);
    }

    const toast = document.createElement("div");
    toast.className = "toast " + (type ? "toast-" + type : "");
    toast.textContent = message;
    container.appendChild(toast);

    setTimeout(function () {
      toast.remove();
    }, 2800);
  }

  /**
   * Update the cart badge count in the navbar.
   */
  function updateNavbarCartCount() {
    const badge = document.getElementById("nav-cart-count");
    if (badge) {
      badge.textContent = getCartCount();
    }
  }

  /**
   * Toggle Login / Sign Up buttons vs. Logged-in Profile & Logout controls in the navbar.
   */
  function updateNavbarAuth() {
    const user = getCurrentUser();
    const guestGroup = document.getElementById("nav-guest-actions");
    const userGroup = document.getElementById("nav-user-actions");
    const navUserName = document.getElementById("nav-user-name");
    const navUserInitial = document.getElementById("nav-user-initial");

    if (!guestGroup || !userGroup) {
      return;
    }

    if (user) {
      guestGroup.classList.add("hidden");
      userGroup.classList.remove("hidden");
      if (navUserName) {
        navUserName.textContent = user.fullName.split(" ")[0];
      }
      if (navUserInitial) {
        navUserInitial.textContent = user.fullName.charAt(0).toUpperCase();
      }
    } else {
      guestGroup.classList.remove("hidden");
      userGroup.classList.add("hidden");
    }
  }

  /**
   * Initialize mobile menu, navbar search, logout button, and footer modals.
   */
  function initSharedNavbarAndFooter() {
    updateNavbarAuth();
    updateNavbarCartCount();

    // Mobile hamburger menu toggle
    const hamburgerBtn = document.getElementById("hamburger-btn");
    const navMenu = document.getElementById("nav-menu");
    if (hamburgerBtn && navMenu) {
      hamburgerBtn.addEventListener("click", function () {
        navMenu.classList.toggle("open");
      });
    }

    // Navbar search form redirects to restaurants listing page
    const navSearchForm = document.getElementById("nav-search-form");
    if (navSearchForm) {
      navSearchForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const input = document.getElementById("nav-search-input");
        const query = input ? input.value.trim() : "";
        const targetUrl = query
          ? "restaurants.html?search=" + encodeURIComponent(query)
          : "restaurants.html";
        window.location.href = targetUrl;
      });
    }

    // Logout button in navbar
    const navLogoutBtn = document.getElementById("nav-logout-btn");
    if (navLogoutBtn) {
      navLogoutBtn.addEventListener("click", function () {
        logoutUser();
        // Redirect away from protected profile page after logout
        if (window.location.pathname.toLowerCase().includes("profile.html")) {
          window.location.href = "login.html";
        }
      });
    }

    // Footer Privacy Policy & Terms modals
    const privacyBtn = document.getElementById("privacy-policy-btn");
    const termsBtn = document.getElementById("terms-btn");

    if (privacyBtn) {
      privacyBtn.addEventListener("click", function () {
        openInfoModal(
          "Privacy Policy",
          "<p><strong>Data Storage:</strong> FoodieHub is a frontend demonstration platform. Your account details, active session, cart items, and order history are stored locally in your browser via localStorage and sessionStorage.</p>" +
            "<p><strong>Information Usage:</strong> Registration details (name, email, phone number) are used solely to personalize your ordering experience and display order history on your profile.</p>" +
            "<p><strong>Security:</strong> You can clear your stored data at any time by logging out or clearing browser storage.</p>"
        );
      });
    }

    if (termsBtn) {
      termsBtn.addEventListener("click", function () {
        openInfoModal(
          "Terms & Conditions",
          "<p><strong>Service Scope:</strong> FoodieHub provides an online food discovery and ordering interface connecting users with curated local partner kitchens.</p>" +
            "<p><strong>Pricing & Taxes:</strong> All menu prices are shown in INR. Applicable delivery fees and 5% GST are calculated transparently in the shopping cart prior to order placement.</p>" +
            "<p><strong>Demo Notice:</strong> No real financial transactions or external deliveries are processed on this demonstration site.</p>"
        );
      });
    }
  }

  /**
   * Open a reusable modal dialog for policy/info content.
   */
  function openInfoModal(title, bodyHtml) {
    let overlay = document.getElementById("info-modal-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "info-modal-overlay";
      overlay.className = "modal-overlay";
      overlay.innerHTML =
        '<div class="modal-card">' +
        '<div class="modal-header">' +
        '<h3 id="info-modal-title"></h3>' +
        '<button type="button" class="modal-close-btn" id="info-modal-close" aria-label="Close modal">&times;</button>' +
        "</div>" +
        '<div class="modal-body" id="info-modal-body"></div>' +
        "</div>";
      document.body.appendChild(overlay);

      overlay.addEventListener("click", function (event) {
        if (event.target === overlay) {
          overlay.classList.add("hidden");
        }
      });

      document.getElementById("info-modal-close").addEventListener("click", function () {
        overlay.classList.add("hidden");
      });
    }

    document.getElementById("info-modal-title").textContent = title;
    document.getElementById("info-modal-body").innerHTML = bodyHtml;
    overlay.classList.remove("hidden");
  }

  /**
   * Render food categories and popular restaurants on the Home page (index.html).
   */
  function initHomePage() {
    const categoriesGrid = document.getElementById("home-categories-grid");
    const popularGrid = document.getElementById("popular-restaurants-grid");
    const heroForm = document.getElementById("hero-search-form");
    const locationInput = document.getElementById("hero-location-input");

    if (locationInput) {
      const savedLocation = localStorage.getItem(STORAGE_KEYS.LOCATION);
      if (savedLocation) {
        locationInput.value = savedLocation;
      }
    }

    if (heroForm) {
      heroForm.addEventListener("submit", function (event) {
        event.preventDefault();
        const locationVal = locationInput ? locationInput.value.trim() : "";
        const foodInput = document.getElementById("hero-food-input");
        const foodVal = foodInput ? foodInput.value.trim() : "";

        if (locationVal) {
          localStorage.setItem(STORAGE_KEYS.LOCATION, locationVal);
        }

        const params = new URLSearchParams();
        if (foodVal) {
          params.set("search", foodVal);
        }
        if (locationVal) {
          params.set("location", locationVal);
        }

        const queryString = params.toString();
        window.location.href = queryString
          ? "restaurants.html?" + queryString
          : "restaurants.html";
      });
    }

    // Render 8 food category cards
    if (categoriesGrid) {
      categoriesGrid.innerHTML = FOOD_CATEGORIES.map(function (cat) {
        return (
          '<a href="restaurants.html?cuisine=' +
          encodeURIComponent(cat.name) +
          '" class="category-card">' +
          '<div class="category-img-wrap">' +
          '<img src="' +
          cat.image +
          '" data-fallback="' +
          cat.fallback +
          '" alt="' +
          cat.name +
          '" loading="lazy" />' +
          "</div>" +
          '<span class="category-name">' +
          cat.name +
          "</span>" +
          "</a>"
        );
      }).join("");
    }

    // Render top 6 popular restaurants from shared dataset
    if (popularGrid && Array.isArray(window.FOODIEHUB_RESTAURANTS)) {
      const popularRestaurants = window.FOODIEHUB_RESTAURANTS.slice()
        .sort(function (a, b) {
          return b.rating - a.rating;
        })
        .slice(0, 6);

      popularGrid.innerHTML = popularRestaurants
        .map(function (restaurant) {
          return window.FoodieHubRestaurants.createRestaurantCardHTML(restaurant);
        })
        .join("");
    }
  }

  // Expose shared API globally for auth.js, restaurants.js, cart.js, and profile.js
  window.FoodieHub = {
    STORAGE_KEYS: STORAGE_KEYS,
    getUsers: getUsers,
    saveUsers: saveUsers,
    getCurrentUser: getCurrentUser,
    setCurrentUser: setCurrentUser,
    refreshCurrentUserSession: refreshCurrentUserSession,
    logoutUser: logoutUser,
    getCart: getCart,
    saveCart: saveCart,
    getCartCount: getCartCount,
    addToCart: addToCart,
    updateCartQuantity: updateCartQuantity,
    removeFromCart: removeFromCart,
    getOrders: getOrders,
    saveOrder: saveOrder,
    formatPrice: formatPrice,
    showToast: showToast,
    updateNavbarAuth: updateNavbarAuth,
    updateNavbarCartCount: updateNavbarCartCount,
    openInfoModal: openInfoModal
  };

  // Gracefully fall back to local images if an external image fails to load
  document.addEventListener(
    "error",
    function (event) {
      const target = event.target;
      if (target && target.tagName === "IMG" && target.dataset.fallback) {
        const fallbackSrc = target.dataset.fallback;
        target.removeAttribute("data-fallback");
        target.src = fallbackSrc;
      }
    },
    true
  );

  document.addEventListener("DOMContentLoaded", function () {
    initSharedNavbarAndFooter();
    initHomePage();
  });
})();
