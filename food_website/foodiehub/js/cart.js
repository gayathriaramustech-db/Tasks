/* ==========================================================================
   FoodieHub - Shopping Cart, Totals Calculation & Order Placement
   File: js/cart.js
   ========================================================================== */

(function () {
  "use strict";

  const DELIVERY_FEE_STANDARD = 40;
  const FREE_DELIVERY_THRESHOLD = 500;
  const TAX_RATE = 0.05; // 5% GST

  /**
   * Calculate subtotal, delivery charge, tax, and final total for a cart array.
   */
  function calculateCartTotals(cart) {
    const subtotal = cart.reduce(function (sum, item) {
      return sum + item.price * item.quantity;
    }, 0);

    const deliveryCharge =
      subtotal === 0 || subtotal >= FREE_DELIVERY_THRESHOLD ? 0 : DELIVERY_FEE_STANDARD;
    const tax = Math.round(subtotal * TAX_RATE);
    const total = subtotal + deliveryCharge + tax;

    return {
      subtotal: subtotal,
      deliveryCharge: deliveryCharge,
      tax: tax,
      total: total
    };
  }

  /**
   * Generate a unique readable Order ID (e.g., FH-482910).
   */
  function generateUniqueOrderId() {
    const timePart = String(Date.now()).slice(-4);
    const randomPart = String(Math.floor(10 + Math.random() * 90));
    return "FH-" + timePart + randomPart;
  }

  /**
   * Initialize Cart page rendering, quantity updates, and order placement flow.
   */
  function initCartPage() {
    const cartLayout = document.getElementById("cart-layout");
    const cartItemsList = document.getElementById("cart-items-list");
    const emptyCartBox = document.getElementById("empty-cart-box");
    const confirmBox = document.getElementById("order-confirmation-box");

    if (!cartLayout || !cartItemsList) {
      return;
    }

    const subtotalEl = document.getElementById("summary-subtotal");
    const deliveryEl = document.getElementById("summary-delivery");
    const taxEl = document.getElementById("summary-tax");
    const totalEl = document.getElementById("summary-total");
    const freeHintEl = document.getElementById("free-delivery-hint");
    const addressInput = document.getElementById("delivery-address-input");
    const placeOrderBtn = document.getElementById("place-order-btn");
    const clearCartBtn = document.getElementById("clear-cart-btn");
    const cartAlert = document.getElementById("cart-alert");

    // Pre-fill delivery address from user profile or saved location
    if (addressInput) {
      const currentUser = window.FoodieHub.getCurrentUser();
      const savedLocation = localStorage.getItem(window.FoodieHub.STORAGE_KEYS.LOCATION) || "";
      if (currentUser && currentUser.address) {
        addressInput.value = currentUser.address;
      } else if (savedLocation) {
        addressInput.value = savedLocation;
      }
    }

    function showCartAlert(message, type) {
      if (!cartAlert) {
        return;
      }
      if (!message) {
        cartAlert.className = "alert hidden";
        cartAlert.innerHTML = "";
        return;
      }
      cartAlert.className = "alert alert-" + (type === "success" ? "success" : "error");
      cartAlert.innerHTML = message;
    }

    /**
     * Render all cart items and update the bill breakdown.
     */
    function renderCart() {
      const cart = window.FoodieHub.getCart();

      if (cart.length === 0) {
        cartLayout.classList.add("hidden");
        if (emptyCartBox && confirmBox && confirmBox.classList.contains("hidden")) {
          emptyCartBox.classList.remove("hidden");
        }
        return;
      }

      if (emptyCartBox) {
        emptyCartBox.classList.add("hidden");
      }
      if (confirmBox) {
        confirmBox.classList.add("hidden");
      }
      cartLayout.classList.remove("hidden");

      // Render cart rows using map()
      cartItemsList.innerHTML = cart
        .map(function (item) {
          const lineTotal = item.price * item.quantity;
          return (
            '<div class="cart-item-row">' +
            '<img class="cart-item-thumb" src="' +
            item.image +
            '" data-fallback="images/hero-food.jpg" alt="' +
            item.name +
            '" />' +
            '<div class="cart-item-details">' +
            "<h3>" +
            item.name +
            "</h3>" +
            '<p class="cart-item-rest">From ' +
            item.restaurantName +
            "</p>" +
            '<span class="cart-item-unit-price">' +
            window.FoodieHub.formatPrice(item.price) +
            " each</span>" +
            "</div>" +
            '<div class="cart-item-actions">' +
            '<div class="qty-control">' +
            '<button type="button" class="qty-btn" data-cart-action="dec" data-id="' +
            item.id +
            '">-</button>' +
            '<span class="qty-value">' +
            item.quantity +
            "</span>" +
            '<button type="button" class="qty-btn" data-cart-action="inc" data-id="' +
            item.id +
            '">+</button>' +
            "</div>" +
            '<span class="cart-item-line-total">' +
            window.FoodieHub.formatPrice(lineTotal) +
            "</span>" +
            '<button type="button" class="remove-item-btn" data-cart-action="remove" data-id="' +
            item.id +
            '">Remove</button>' +
            "</div>" +
            "</div>"
          );
        })
        .join("");

      // Update bill summary
      const totals = calculateCartTotals(cart);
      subtotalEl.textContent = window.FoodieHub.formatPrice(totals.subtotal);
      deliveryEl.textContent =
        totals.deliveryCharge === 0
          ? "FREE"
          : window.FoodieHub.formatPrice(totals.deliveryCharge);
      taxEl.textContent = window.FoodieHub.formatPrice(totals.tax);
      totalEl.textContent = window.FoodieHub.formatPrice(totals.total);

      if (freeHintEl) {
        if (totals.subtotal < FREE_DELIVERY_THRESHOLD) {
          const remaining = FREE_DELIVERY_THRESHOLD - totals.subtotal;
          freeHintEl.textContent =
            "Add " +
            window.FoodieHub.formatPrice(remaining) +
            " more to unlock FREE delivery!";
          freeHintEl.classList.remove("hidden");
        } else {
          freeHintEl.textContent = "Awesome! You unlocked FREE delivery on this order.";
          freeHintEl.classList.remove("hidden");
        }
      }

      // Bind quantity and remove buttons
      cartItemsList.querySelectorAll("[data-cart-action]").forEach(function (button) {
        button.addEventListener("click", function () {
          const action = button.getAttribute("data-cart-action");
          const itemId = button.getAttribute("data-id");

          if (action === "inc") {
            window.FoodieHub.updateCartQuantity(itemId, 1);
          } else if (action === "dec") {
            window.FoodieHub.updateCartQuantity(itemId, -1);
          } else if (action === "remove") {
            window.FoodieHub.removeFromCart(itemId);
            window.FoodieHub.showToast("Item removed from cart.", "error");
          }
          renderCart();
        });
      });
    }

    // Clear entire cart button
    if (clearCartBtn) {
      clearCartBtn.addEventListener("click", function () {
        window.FoodieHub.saveCart([]);
        showCartAlert("", "");
        renderCart();
        window.FoodieHub.showToast("Cart cleared.", "error");
      });
    }

    // Place Order button
    if (placeOrderBtn) {
      placeOrderBtn.addEventListener("click", function () {
        showCartAlert("", "");
        const cart = window.FoodieHub.getCart();
        if (cart.length === 0) {
          return;
        }

        // 1. Check whether user is logged in
        const currentUser = window.FoodieHub.getCurrentUser();
        if (!currentUser) {
          showCartAlert(
            'Please <a href="login.html?redirect=cart" class="text-link">log in</a> or <a href="signup.html" class="text-link">create an account</a> to place your order.',
            "error"
          );
          window.FoodieHub.showToast("Login required to place order.", "error");
          return;
        }

        // 2. Validate delivery address
        const deliveryAddress = addressInput ? addressInput.value.trim() : "";
        if (!deliveryAddress) {
          showCartAlert("Please enter a delivery address before placing your order.", "error");
          if (addressInput) {
            addressInput.focus();
          }
          return;
        }

        // 3. Build and save order object
        const totals = calculateCartTotals(cart);
        const orderId = generateUniqueOrderId();
        const restaurantNames = Array.from(
          new Set(
            cart.map(function (item) {
              return item.restaurantName;
            })
          )
        );

        const newOrder = {
          orderId: orderId,
          userId: currentUser.id,
          userEmail: currentUser.email,
          userName: currentUser.fullName,
          deliveryAddress: deliveryAddress,
          restaurants: restaurantNames,
          items: cart.slice(),
          subtotal: totals.subtotal,
          deliveryCharge: totals.deliveryCharge,
          tax: totals.tax,
          total: totals.total,
          status: "Confirmed & Preparing",
          createdAt: new Date().toISOString()
        };

        window.FoodieHub.saveOrder(newOrder);

        // 4. Clear cart after successful order placement
        window.FoodieHub.saveCart([]);
        window.FoodieHub.showToast("Order " + orderId + " placed successfully!", "success");

        // 5. Render Order Confirmation screen
        showOrderConfirmation(newOrder);
      });
    }

    function showOrderConfirmation(order) {
      cartLayout.classList.add("hidden");
      if (emptyCartBox) {
        emptyCartBox.classList.add("hidden");
      }
      if (!confirmBox) {
        return;
      }

      document.getElementById("confirm-order-id").textContent = "Order ID: " + order.orderId;
      document.getElementById("confirm-order-summary").innerHTML =
        "<p><strong>Restaurants:</strong> " +
        order.restaurants.join(", ") +
        "</p>" +
        "<p><strong>Deliver To:</strong> " +
        order.deliveryAddress +
        "</p>" +
        "<p><strong>Items Ordered:</strong> " +
        order.items
          .map(function (item) {
            return item.name + " × " + item.quantity;
          })
          .join(", ") +
        "</p>" +
        "<p><strong>Total Paid (incl. GST &amp; delivery):</strong> " +
        window.FoodieHub.formatPrice(order.total) +
        "</p>";

      confirmBox.classList.remove("hidden");
    }

    renderCart();
  }

  document.addEventListener("DOMContentLoaded", initCartPage);
})();
