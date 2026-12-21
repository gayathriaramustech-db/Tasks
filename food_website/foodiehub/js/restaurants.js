/* ==========================================================================
   FoodieHub - Restaurants Data, Listing Filters & Restaurant Details Menu
   File: js/restaurants.js
   ========================================================================== */

(function () {
  "use strict";

  // Fixed menu category order required on Restaurant Details page
  const MENU_CATEGORIES = [
    "Recommended",
    "Starters",
    "Main Course",
    "Biryani",
    "Desserts",
    "Beverages"
  ];

  // Curated restaurant dataset with complete food menus
  const RESTAURANTS_DATA = [
    {
      id: "rest-1",
      name: "Royal Biryani House",
      cuisine: "Biryani, North Indian",
      categories: ["Biryani", "North Indian"],
      rating: 4.8,
      deliveryTime: 25,
      priceForTwo: 550,
      offer: "20% OFF UPTO ₹120",
      image: "images/biryani.jpg",
      fallback: "images/hero-food.jpg",
      description:
        "Slow-cooked dum biryanis layered with aged basmati rice, saffron, and aromatic house-ground spices served alongside rich Mughlai curries.",
      menu: [
        {
          id: "m-101",
          name: "Hyderabadi Chicken Dum Biryani",
          category: "Recommended",
          price: 320,
          isVeg: false,
          image: "images/biryani.jpg",
          fallback: "images/hero-food.jpg",
          description: "Signature saffron-infused basmati rice cooked on dum with tender marinated chicken and crispy birista."
        },
        {
          id: "m-102",
          name: "Paneer Tikka Skewers",
          category: "Starters",
          price: 240,
          isVeg: true,
          image: "images/starters.jpg",
          fallback: "images/hero-food.jpg",
          description: "Char-grilled cottage cheese cubes marinated in yogurt, Kashmiri chili, and roasted cumin with mint chutney."
        },
        {
          id: "m-103",
          name: "Butter Chicken & Garlic Naan",
          category: "Main Course",
          price: 340,
          isVeg: false,
          image: "images/north-indian.jpg",
          fallback: "images/hero-food.jpg",
          description: "Velvety tomato-butter gravy simmered with tandoori chicken morsels, served with two crisp garlic naans."
        },
        {
          id: "m-104",
          name: "Lucknowi Mutton Biryani",
          category: "Biryani",
          price: 390,
          isVeg: false,
          image: "https://images.unsplash.com/photo-1589302168068-964664d93dc0?auto=format&fit=crop&w=800&q=80",
          fallback: "images/biryani.jpg",
          description: "Fragrant Awadhi-style mutton biryani delicately spiced with kewra water, rose petals, and whole garam masala."
        },
        {
          id: "m-105",
          name: "Subz Dum Handi Biryani",
          category: "Biryani",
          price: 260,
          isVeg: true,
          image: "images/biryani.jpg",
          fallback: "images/hero-food.jpg",
          description: "Garden vegetables, paneer, and caramelized onions slow-cooked with saffron rice and served with burani raita."
        },
        {
          id: "m-106",
          name: "Warm Chocolate Lava Cake",
          category: "Desserts",
          price: 165,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Rich dark chocolate cake with a molten fudge center dusted with cocoa and fresh berries."
        },
        {
          id: "m-107",
          name: "Royal Mango Lassi",
          category: "Beverages",
          price: 120,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Chilled Alphonso mango yogurt smoothie topped with crushed pistachios and cardamom."
        }
      ]
    },
    {
      id: "rest-2",
      name: "Napoli Wood-Fired Pizza",
      cuisine: "Pizza, Italian",
      categories: ["Pizza", "Desserts"],
      rating: 4.7,
      deliveryTime: 22,
      priceForTwo: 600,
      offer: "FREE DELIVERY",
      image: "images/pizza.jpg",
      fallback: "images/hero-food.jpg",
      description:
        "Artisanal 48-hour fermented sourdough pizzas baked in a blazing brick oven with San Marzano tomatoes and fresh buffalo mozzarella.",
      menu: [
        {
          id: "m-201",
          name: "Classic Margherita & Pepperoni",
          category: "Recommended",
          price: 399,
          isVeg: false,
          image: "images/pizza.jpg",
          fallback: "images/hero-food.jpg",
          description: "Half hand-stretched Margherita with fresh basil and half smoky pepperoni with melted fior di latte."
        },
        {
          id: "m-202",
          name: "Crispy Peri-Peri Paneer Bites",
          category: "Starters",
          price: 210,
          isVeg: true,
          image: "images/starters.jpg",
          fallback: "images/hero-food.jpg",
          description: "Golden oven-roasted herb bites tossed in zesty chili garlic glaze and served with herbed dip."
        },
        {
          id: "m-203",
          name: "Truffle Mushroom Farmhouse Pizza",
          category: "Main Course",
          price: 429,
          isVeg: true,
          image: "images/pizza.jpg",
          fallback: "images/hero-food.jpg",
          description: "Wood-fired crust topped with roasted cremini mushrooms, caramelized onions, mozzarella, and white truffle oil."
        },
        {
          id: "m-204",
          name: "Molten Choco Lava Fondant",
          category: "Desserts",
          price: 179,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Warm Belgian chocolate fondant served with fresh strawberries and blueberries."
        },
        {
          id: "m-205",
          name: "Mint Citrus Cooler",
          category: "Beverages",
          price: 110,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Sparkling lime, crushed mint leaves, and chilled sparkling soda over crushed ice."
        }
      ]
    },
    {
      id: "rest-3",
      name: "SmashCraft Burger Co.",
      cuisine: "Burgers, Fast Food",
      categories: ["Burgers", "Beverages"],
      rating: 4.6,
      deliveryTime: 20,
      priceForTwo: 450,
      offer: "FLAT ₹100 OFF",
      image: "images/burger.jpg",
      fallback: "images/hero-food.jpg",
      description:
        "Juicy double-seared smash burgers stacked on toasted butter brioche buns with aged cheddar, house pickles, and signature sauces.",
      menu: [
        {
          id: "m-301",
          name: "Double Smash Cheddar Burger",
          category: "Recommended",
          price: 279,
          isVeg: false,
          image: "images/burger.jpg",
          fallback: "images/hero-food.jpg",
          description: "Two crispy-edged smashed patties, double aged cheddar, vine tomato, crisp lettuce, and smoky burger sauce."
        },
        {
          id: "m-302",
          name: "Crispy Veg Spring Rolls",
          category: "Starters",
          price: 169,
          isVeg: true,
          image: "images/starters.jpg",
          fallback: "images/hero-food.jpg",
          description: "Crunchy golden rolls stuffed with spiced veggies and served with tangy dip."
        },
        {
          id: "m-303",
          name: "Peri-Peri Crispy Chicken Burger",
          category: "Main Course",
          price: 259,
          isVeg: false,
          image: "images/burger.jpg",
          fallback: "images/hero-food.jpg",
          description: "Buttermilk fried chicken fillet glazed with peri-peri seasoning, slaw, and melted cheese on brioche."
        },
        {
          id: "m-304",
          name: "Belgian Fudge Brownie Cake",
          category: "Desserts",
          price: 155,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Decadent dark chocolate fudge cake finished with chocolate ganache."
        },
        {
          id: "m-305",
          name: "Iced Cold Brew Caramel",
          category: "Beverages",
          price: 145,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "18-hour cold-steeped arabica coffee swirled with sweet cream over ice."
        }
      ]
    },
    {
      id: "rest-4",
      name: "Tandoor & Curry Junction",
      cuisine: "North Indian, Biryani",
      categories: ["North Indian", "Biryani"],
      rating: 4.5,
      deliveryTime: 30,
      priceForTwo: 500,
      offer: "15% OFF",
      image: "images/north-indian.jpg",
      fallback: "images/hero-food.jpg",
      description:
        "Authentic Punjabi & Mughlai comfort food crafted in clay tandoors and slow-simmered copper kadhais.",
      menu: [
        {
          id: "m-401",
          name: "Signature Butter Chicken Bowl",
          category: "Recommended",
          price: 330,
          isVeg: false,
          image: "images/north-indian.jpg",
          fallback: "images/hero-food.jpg",
          description: "Creamy char-grilled chicken tikka simmered in spiced tomato-cashew makhani sauce with butter naan."
        },
        {
          id: "m-402",
          name: "Charred Paneer Tikka Platter",
          category: "Starters",
          price: 255,
          isVeg: true,
          image: "images/starters.jpg",
          fallback: "images/hero-food.jpg",
          description: "Smoky tandoori paneer skewers with roasted bell peppers, onions, and fresh mint chutney."
        },
        {
          id: "m-403",
          name: "Paneer Makhani & Garlic Naan",
          category: "Main Course",
          price: 295,
          isVeg: true,
          image: "images/north-indian.jpg",
          fallback: "images/hero-food.jpg",
          description: "Soft cottage cheese simmered in buttery tomato gravy paired with flaky cilantro garlic naan."
        },
        {
          id: "m-404",
          name: "Zafrani Chicken Biryani",
          category: "Biryani",
          price: 315,
          isVeg: false,
          image: "images/biryani.jpg",
          fallback: "images/hero-food.jpg",
          description: "Aromatic long-grain basmati rice cooked with roasted spices, cashews, and tender chicken."
        },
        {
          id: "m-405",
          name: "Pista Mango Lassi",
          category: "Beverages",
          price: 115,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Thick creamy lassi blended with sweet mango pulp and garnished with toasted pistachios."
        }
      ]
    },
    {
      id: "rest-5",
      name: "Wok & Flame Express",
      cuisine: "Chinese, Asian",
      categories: ["Chinese"],
      rating: 4.4,
      deliveryTime: 26,
      priceForTwo: 420,
      offer: "25% OFF UPTO ₹100",
      image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
      fallback: "images/starters.jpg",
      description:
        "High-flame wok-tossed Hakka noodles, crispy Manchurian, dim sums, and bold Sichuan sauces delivered piping hot.",
      menu: [
        {
          id: "m-501",
          name: "Chili Garlic Hakka Noodles",
          category: "Recommended",
          price: 225,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
          fallback: "images/starters.jpg",
          description: "Wok-tossed noodles with crunchy bell peppers, spring onions, roasted garlic, and smoky soy sauce."
        },
        {
          id: "m-502",
          name: "Crispy Veg Spring Rolls",
          category: "Starters",
          price: 175,
          isVeg: true,
          image: "images/starters.jpg",
          fallback: "images/hero-food.jpg",
          description: "Six golden-fried pastry rolls filled with julienned cabbage, carrots, and glass noodles."
        },
        {
          id: "m-503",
          name: "Schezwan Fried Rice & Manchurian",
          category: "Main Course",
          price: 265,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1552611052-33e04de081de?auto=format&fit=crop&w=800&q=80",
          fallback: "images/starters.jpg",
          description: "Fiery Schezwan wok-fried rice paired with juicy vegetable Manchurian balls in savory garlic gravy."
        },
        {
          id: "m-504",
          name: "Berry Choco Lava Tart",
          category: "Desserts",
          price: 150,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Warm chocolate lava dessert topped with fresh seasonal berries."
        },
        {
          id: "m-505",
          name: "Yuzu Mint Sparkler",
          category: "Beverages",
          price: 110,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Refreshing citrus sparkler infused with fresh mint and lime zest."
        }
      ]
    },
    {
      id: "rest-6",
      name: "Dosa Plaza Dakshin",
      cuisine: "South Indian",
      categories: ["South Indian"],
      rating: 4.7,
      deliveryTime: 24,
      priceForTwo: 320,
      offer: "COMBO SAVER 20% OFF",
      image: "https://images.unsplash.com/photo-1694849789325-914b71ab4075?auto=format&fit=crop&w=800&q=80",
      fallback: "images/north-indian.jpg",
      description:
        "Crisp golden ghee roast dosas, fluffy idlis, filter coffee, and traditional coconut chutneys prepared fresh every morning.",
      menu: [
        {
          id: "m-601",
          name: "Ghee Masala Dosa Platter",
          category: "Recommended",
          price: 185,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1694849789325-914b71ab4075?auto=format&fit=crop&w=800&q=80",
          fallback: "images/north-indian.jpg",
          description: "Crispy golden crepe roasted in pure ghee, stuffed with spiced potato masala, sambar, and three chutneys."
        },
        {
          id: "m-602",
          name: "Pepper Paneer Roast Skewers",
          category: "Starters",
          price: 210,
          isVeg: true,
          image: "images/starters.jpg",
          fallback: "images/hero-food.jpg",
          description: "South Indian black pepper and curry leaf seared paneer bites with coriander chutney."
        },
        {
          id: "m-603",
          name: "Mysore Butter Masala Dosa",
          category: "Main Course",
          price: 205,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1694849789325-914b71ab4075?auto=format&fit=crop&w=800&q=80",
          fallback: "images/north-indian.jpg",
          description: "Fiery red garlic chutney lined dosa filled with spiced potatoes and served with steaming vegetable sambar."
        },
        {
          id: "m-604",
          name: "Donne Herb Chicken Biryani",
          category: "Biryani",
          price: 275,
          isVeg: false,
          image: "images/biryani.jpg",
          fallback: "images/hero-food.jpg",
          description: "Bengaluru-style short-grain biryani cooked with fresh coriander, mint paste, and aromatic spices."
        },
        {
          id: "m-605",
          name: "Iced South Indian Cold Coffee",
          category: "Beverages",
          price: 125,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Chilled Chikmagalur filter coffee decoction blended with velvety cream over ice."
        }
      ]
    },
    {
      id: "rest-7",
      name: "Velvet Crumb Desserts",
      cuisine: "Desserts, Bakery",
      categories: ["Desserts"],
      rating: 4.9,
      deliveryTime: 18,
      priceForTwo: 350,
      offer: "FREE BROWNIE ON ₹499+",
      image: "images/desserts.jpg",
      fallback: "images/hero-food.jpg",
      description:
        "Handcrafted molten lava cakes, Belgian chocolate tarts, and artisan pastries baked fresh in small batches.",
      menu: [
        {
          id: "m-701",
          name: "Signature Belgian Chocolate Lava Cake",
          category: "Recommended",
          price: 189,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Warm 70% dark chocolate cake with an oozing truffle center, raspberries, and cocoa dust."
        },
        {
          id: "m-702",
          name: "Double Berry Fudge Molten Cake",
          category: "Desserts",
          price: 215,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Rich chocolate sponge topped with fresh strawberries, blueberries, and mint sprig."
        },
        {
          id: "m-703",
          name: "Classic Vanilla Bean Gelato",
          category: "Desserts",
          price: 160,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
          fallback: "images/desserts.jpg",
          description: "Silky Madagascar vanilla bean gelato scoops served chilled."
        },
        {
          id: "m-704",
          name: "Iced Mocha Cold Brew",
          category: "Beverages",
          price: 150,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Chilled espresso and cocoa cream poured over crystal ice."
        }
      ]
    },
    {
      id: "rest-8",
      name: "Scoop Studio Creamery",
      cuisine: "Ice Cream, Desserts",
      categories: ["Ice Cream", "Desserts"],
      rating: 4.8,
      deliveryTime: 19,
      priceForTwo: 300,
      offer: "BUY 2 GET 1 SCOOP",
      image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
      fallback: "images/desserts.jpg",
      description:
        "Small-batch artisanal ice creams, Italian gelatos, and waffle sundaes churned daily with real fruits and Belgian cocoa.",
      menu: [
        {
          id: "m-801",
          name: "Belgian Choco & Berry Waffle Sundae",
          category: "Recommended",
          price: 210,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?auto=format&fit=crop&w=800&q=80",
          fallback: "images/desserts.jpg",
          description: "Three rich scoops of chocolate, strawberry, and pistachio gelato in a crisp waffle bowl."
        },
        {
          id: "m-802",
          name: "Roasted Pistachio Gelato Tub",
          category: "Desserts",
          price: 240,
          isVeg: true,
          image: "https://images.unsplash.com/photo-1627373719412-746f5c1e5363?auto=format&fit=crop&w=800&q=80",
          fallback: "images/desserts.jpg",
          description: "Creamy Sicilian-style pistachio gelato studded with caramelized nut crunch."
        },
        {
          id: "m-803",
          name: "Warm Lava Cake A La Mode",
          category: "Desserts",
          price: 230,
          isVeg: true,
          image: "images/desserts.jpg",
          fallback: "images/hero-food.jpg",
          description: "Gooey molten chocolate lava cake paired with chilled berry swirl ice cream."
        },
        {
          id: "m-804",
          name: "Mango Cream Shake",
          category: "Beverages",
          price: 135,
          isVeg: true,
          image: "images/beverages.jpg",
          fallback: "images/hero-food.jpg",
          description: "Thick mango ice cream milkshake topped with pistachio crumble."
        }
      ]
    }
  ];

  // Expose dataset globally for index.html popular section
  window.FOODIEHUB_RESTAURANTS = RESTAURANTS_DATA;

  /**
   * Generate reusable HTML string for a Restaurant Card.
   */
  function createRestaurantCardHTML(restaurant) {
    return (
      '<article class="restaurant-card">' +
      '<div class="restaurant-card-media">' +
      '<img src="' +
      restaurant.image +
      '" data-fallback="' +
      restaurant.fallback +
      '" alt="' +
      restaurant.name +
      '" loading="lazy" />' +
      '<span class="restaurant-offer-tag">' +
      restaurant.offer +
      "</span>" +
      "</div>" +
      '<div class="restaurant-card-body">' +
      '<div class="restaurant-card-top">' +
      '<h3 class="restaurant-name">' +
      restaurant.name +
      "</h3>" +
      '<span class="restaurant-rating-pill">&#9733; ' +
      restaurant.rating.toFixed(1) +
      "</span>" +
      "</div>" +
      '<p class="restaurant-cuisine">' +
      restaurant.cuisine +
      "</p>" +
      '<div class="restaurant-meta">' +
      "<span>&#128337; " +
      restaurant.deliveryTime +
      " mins</span>" +
      "<span>₹" +
      restaurant.priceForTwo +
      " for two</span>" +
      "</div>" +
      '<a href="restaurant-details.html?id=' +
      encodeURIComponent(restaurant.id) +
      '" class="btn btn-primary">View Menu</a>' +
      "</div>" +
      "</article>"
    );
  }

  /**
   * Initialize the Restaurant Listing page (restaurants.html) with search, filters, and sorting.
   */
  function initRestaurantsListingPage() {
    const grid = document.getElementById("restaurants-list-grid");
    if (!grid) {
      return;
    }

    const searchInput = document.getElementById("filter-search");
    const cuisineSelect = document.getElementById("filter-cuisine");
    const ratingSelect = document.getElementById("filter-rating");
    const sortSelect = document.getElementById("filter-sort");
    const resetBtn = document.getElementById("reset-filters-btn");
    const emptyResetBtn = document.getElementById("empty-reset-btn");
    const countLabel = document.getElementById("restaurants-count-text");
    const noResultsBox = document.getElementById("no-results-box");
    const locationBadge = document.getElementById("listing-location-text");

    // Pre-fill filters from URL query parameters (e.g. from Home page category or search)
    const params = new URLSearchParams(window.location.search);
    const initialSearch = params.get("search") || "";
    const initialCuisine = params.get("cuisine") || "All";
    const urlLocation = params.get("location") || localStorage.getItem("foodiehub_location") || "";

    if (searchInput && initialSearch) {
      searchInput.value = initialSearch;
    }

    if (cuisineSelect && initialCuisine !== "All") {
      // Match option if present
      const matchingOption = Array.from(cuisineSelect.options).find(function (opt) {
        return opt.value.toLowerCase() === initialCuisine.toLowerCase();
      });
      if (matchingOption) {
        cuisineSelect.value = matchingOption.value;
      }
    }

    if (locationBadge && urlLocation) {
      locationBadge.textContent = "Delivering to " + urlLocation;
    }

    /**
     * Apply search, cuisine filter, rating filter, and sorting using filter(), sort(), map(), forEach().
     */
    function applyFiltersAndRender() {
      const query = searchInput ? searchInput.value.trim().toLowerCase() : "";
      const selectedCuisine = cuisineSelect ? cuisineSelect.value : "All";
      const minRating = ratingSelect ? parseFloat(ratingSelect.value) : 0;
      const sortBy = sortSelect ? sortSelect.value : "recommended";

      // 1. Filter restaurants using Array.prototype.filter()
      const filteredRestaurants = RESTAURANTS_DATA.filter(function (restaurant) {
        // Match restaurant name, cuisine string, or any dish name in its menu
        let matchesQuery = true;
        if (query) {
          const inName = restaurant.name.toLowerCase().includes(query);
          const inCuisine = restaurant.cuisine.toLowerCase().includes(query);
          const inMenu = restaurant.menu.some(function (dish) {
            return dish.name.toLowerCase().includes(query);
          });
          matchesQuery = inName || inCuisine || inMenu;
        }

        // Match selected cuisine category
        let matchesCuisine = true;
        if (selectedCuisine !== "All") {
          matchesCuisine = restaurant.categories.some(function (cat) {
            return cat.toLowerCase() === selectedCuisine.toLowerCase();
          });
        }

        // Match minimum star rating
        const matchesRating = restaurant.rating >= minRating;

        return matchesQuery && matchesCuisine && matchesRating;
      });

      // 2. Sort filtered results using Array.prototype.sort()
      const sortedRestaurants = filteredRestaurants.slice().sort(function (a, b) {
        if (sortBy === "rating-desc") {
          return b.rating - a.rating;
        }
        if (sortBy === "delivery-asc") {
          return a.deliveryTime - b.deliveryTime;
        }
        return 0;
      });

      // Update result count label
      if (countLabel) {
        countLabel.innerHTML =
          "Showing <span>" +
          sortedRestaurants.length +
          "</span> restaurant" +
          (sortedRestaurants.length === 1 ? "" : "s");
      }

      // Display empty state if no restaurants match
      if (sortedRestaurants.length === 0) {
        grid.innerHTML = "";
        grid.classList.add("hidden");
        if (noResultsBox) {
          noResultsBox.classList.remove("hidden");
        }
        return;
      }

      if (noResultsBox) {
        noResultsBox.classList.add("hidden");
      }
      grid.classList.remove("hidden");

      // 3. Render cards dynamically using Array.prototype.map() and Array.prototype.forEach()
      const cardMarkupList = sortedRestaurants.map(function (restaurant) {
        return createRestaurantCardHTML(restaurant);
      });

      grid.innerHTML = "";
      cardMarkupList.forEach(function (cardHtml) {
        grid.insertAdjacentHTML("beforeend", cardHtml);
      });
    }

    function resetAllFilters() {
      if (searchInput) searchInput.value = "";
      if (cuisineSelect) cuisineSelect.value = "All";
      if (ratingSelect) ratingSelect.value = "0";
      if (sortSelect) sortSelect.value = "recommended";
      applyFiltersAndRender();
    }

    if (searchInput) searchInput.addEventListener("input", applyFiltersAndRender);
    if (cuisineSelect) cuisineSelect.addEventListener("change", applyFiltersAndRender);
    if (ratingSelect) ratingSelect.addEventListener("change", applyFiltersAndRender);
    if (sortSelect) sortSelect.addEventListener("change", applyFiltersAndRender);
    if (resetBtn) resetBtn.addEventListener("click", resetAllFilters);
    if (emptyResetBtn) emptyResetBtn.addEventListener("click", resetAllFilters);

    applyFiltersAndRender();
  }

  /**
   * Initialize the Restaurant Details page (restaurant-details.html) and interactive menu cart controls.
   */
  function initRestaurantDetailsPage() {
    const heroContainer = document.getElementById("restaurant-hero-container");
    const menuContainer = document.getElementById("restaurant-menu-container");
    const tabsContainer = document.getElementById("menu-category-tabs");

    if (!heroContainer || !menuContainer) {
      return;
    }

    const params = new URLSearchParams(window.location.search);
    const restaurantId = params.get("id") || RESTAURANTS_DATA[0].id;

    const restaurant =
      RESTAURANTS_DATA.find(function (item) {
        return item.id === restaurantId;
      }) || RESTAURANTS_DATA[0];

    // Update page title & breadcrumb
    document.title = restaurant.name + " - FoodieHub";
    const breadcrumbName = document.getElementById("breadcrumb-restaurant-name");
    if (breadcrumbName) {
      breadcrumbName.textContent = restaurant.name;
    }

    // Render restaurant header summary
    heroContainer.innerHTML =
      '<div class="restaurant-hero-img">' +
      '<img src="' +
      restaurant.image +
      '" data-fallback="' +
      restaurant.fallback +
      '" alt="' +
      restaurant.name +
      '" />' +
      "</div>" +
      '<div class="restaurant-hero-info">' +
      "<h1>" +
      restaurant.name +
      "</h1>" +
      '<p class="restaurant-hero-cuisine">' +
      restaurant.cuisine +
      "</p>" +
      '<p class="restaurant-hero-desc">' +
      restaurant.description +
      "</p>" +
      '<div class="restaurant-hero-stats">' +
      '<div class="stat-pill"><strong>&#9733; ' +
      restaurant.rating.toFixed(1) +
      "</strong><span>Customer Rating</span></div>" +
      '<div class="stat-pill"><strong>' +
      restaurant.deliveryTime +
      " mins</strong><span>Delivery Time</span></div>" +
      '<div class="stat-pill"><strong>₹' +
      restaurant.priceForTwo +
      "</strong><span>Cost for Two</span></div>" +
      '<div class="stat-pill"><strong>' +
      restaurant.offer +
      "</strong><span>Active Offer</span></div>" +
      "</div>" +
      "</div>";

    let activeCategory = "All";

    /**
     * Render category filter tabs including All + the 6 standard menu categories.
     */
    function renderCategoryTabs() {
      if (!tabsContainer) {
        return;
      }
      const allTabs = ["All"].concat(MENU_CATEGORIES);
      tabsContainer.innerHTML = allTabs
        .map(function (cat) {
          const isActive = cat === activeCategory ? " active" : "";
          return (
            '<button type="button" class="category-tab' +
            isActive +
            '" data-category="' +
            cat +
            '">' +
            cat +
            "</button>"
          );
        })
        .join("");

      tabsContainer.querySelectorAll(".category-tab").forEach(function (btn) {
        btn.addEventListener("click", function () {
          activeCategory = btn.getAttribute("data-category");
          renderCategoryTabs();
          renderMenuItems();
        });
      });
    }

    /**
     * Find quantity of a dish currently in the shopping cart.
     */
    function getItemQtyInCart(itemId) {
      const cart = window.FoodieHub.getCart();
      const found = cart.find(function (c) {
        return c.id === itemId;
      });
      return found ? found.quantity : 0;
    }

    /**
     * Build markup for a single food item card with Add or +/- quantity buttons.
     */
    function buildMenuItemHTML(item) {
      const qty = getItemQtyInCart(item.id);
      const vegClass = item.isVeg ? "" : " non-veg";
      const vegLabel = item.isVeg ? "Veg" : "Non-Veg";

      const actionHtml =
        qty > 0
          ? '<div class="qty-control">' +
            '<button type="button" class="qty-btn" data-action="dec" data-id="' +
            item.id +
            '">-</button>' +
            '<span class="qty-value">' +
            qty +
            "</span>" +
            '<button type="button" class="qty-btn" data-action="inc" data-id="' +
            item.id +
            '">+</button>' +
            "</div>"
          : '<button type="button" class="add-item-btn" data-action="add" data-id="' +
            item.id +
            '">ADD</button>';

      return (
        '<article class="menu-item-card">' +
        '<div class="menu-item-info">' +
        '<span class="veg-badge' +
        vegClass +
        '"><span class="veg-square"></span>' +
        vegLabel +
        "</span>" +
        '<h3 class="menu-item-name">' +
        item.name +
        "</h3>" +
        '<div class="menu-item-price">' +
        window.FoodieHub.formatPrice(item.price) +
        "</div>" +
        '<p class="menu-item-desc">' +
        item.description +
        "</p>" +
        "</div>" +
        '<div class="menu-item-media">' +
        '<img class="menu-item-img" src="' +
        item.image +
        '" data-fallback="' +
        item.fallback +
        '" alt="' +
        item.name +
        '" loading="lazy" />' +
        '<div class="menu-add-action">' +
        actionHtml +
        "</div>" +
        "</div>" +
        "</article>"
      );
    }

    /**
     * Render menu groups and attach Add / Increment / Decrement handlers.
     */
    function renderMenuItems() {
      const categoriesToShow =
        activeCategory === "All" ? MENU_CATEGORIES : [activeCategory];

      let html = "";

      categoriesToShow.forEach(function (categoryName) {
        const itemsInCat = restaurant.menu.filter(function (item) {
          return item.category === categoryName;
        });

        if (itemsInCat.length > 0) {
          html +=
            '<section class="menu-section-group">' +
            '<h2 class="menu-group-heading">' +
            categoryName +
            ' <span class="menu-group-count">' +
            itemsInCat.length +
            "</span></h2>" +
            '<div class="menu-items-grid">' +
            itemsInCat.map(buildMenuItemHTML).join("") +
            "</div>" +
            "</section>";
        }
      });

      if (!html) {
        html =
          '<div class="no-results-card">' +
          "<h2>No items in " +
          activeCategory +
          "</h2>" +
          "<p>This kitchen specializes in other dishes. View all categories to explore their full menu.</p>" +
          '<button type="button" class="btn btn-primary" id="show-all-menu-btn">Show Full Menu</button>' +
          "</div>";
      }

      menuContainer.innerHTML = html;

      const showAllBtn = document.getElementById("show-all-menu-btn");
      if (showAllBtn) {
        showAllBtn.addEventListener("click", function () {
          activeCategory = "All";
          renderCategoryTabs();
          renderMenuItems();
        });
      }

      // Attach click handlers for ADD, +, and - buttons
      menuContainer.querySelectorAll("[data-action]").forEach(function (button) {
        button.addEventListener("click", function () {
          const action = button.getAttribute("data-action");
          const itemId = button.getAttribute("data-id");
          const dish = restaurant.menu.find(function (m) {
            return m.id === itemId;
          });

          if (!dish) {
            return;
          }

          if (action === "add") {
            window.FoodieHub.addToCart({
              id: dish.id,
              name: dish.name,
              price: dish.price,
              image: dish.image,
              restaurantId: restaurant.id,
              restaurantName: restaurant.name
            });
          } else if (action === "inc") {
            window.FoodieHub.updateCartQuantity(itemId, 1);
          } else if (action === "dec") {
            window.FoodieHub.updateCartQuantity(itemId, -1);
          }

          renderMenuItems();
          updateFloatingCartBar();
        });
      });
    }

    /**
     * Show sticky bottom summary bar whenever the user has items in the cart.
     */
    function updateFloatingCartBar() {
      const bar = document.getElementById("floating-cart-bar");
      const barText = document.getElementById("floating-cart-text");
      if (!bar || !barText) {
        return;
      }

      const cart = window.FoodieHub.getCart();
      const totalItems = window.FoodieHub.getCartCount();
      const subtotal = cart.reduce(function (sum, item) {
        return sum + item.price * item.quantity;
      }, 0);

      if (totalItems > 0) {
        barText.textContent =
          totalItems +
          " item" +
          (totalItems === 1 ? "" : "s") +
          " added | Subtotal: " +
          window.FoodieHub.formatPrice(subtotal);
        bar.classList.remove("hidden");
      } else {
        bar.classList.add("hidden");
      }
    }

    renderCategoryTabs();
    renderMenuItems();
    updateFloatingCartBar();
  }

  window.FoodieHubRestaurants = {
    createRestaurantCardHTML: createRestaurantCardHTML
  };

  document.addEventListener("DOMContentLoaded", function () {
    initRestaurantsListingPage();
    initRestaurantDetailsPage();
  });
})();
