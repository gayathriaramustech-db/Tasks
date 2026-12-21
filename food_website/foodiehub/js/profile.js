/* ==========================================================================
   FoodieHub - User Profile, Profile Update & Order History
   File: js/profile.js
   ========================================================================== */

(function () {
  "use strict";

  /**
   * Format ISO timestamp into a friendly readable date and time string.
   */
  function formatOrderDate(isoString) {
    try {
      const date = new Date(isoString);
      return date.toLocaleString("en-IN", {
        day: "numeric",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      });
    } catch (error) {
      return isoString;
    }
  }

  /**
   * Render order history cards for the currently logged-in user.
   */
  function renderOrderHistory(user) {
    const ordersList = document.getElementById("orders-history-list");
    if (!ordersList) {
      return;
    }

    const allOrders = window.FoodieHub.getOrders();
    const userOrders = allOrders.filter(function (order) {
      return (
        order.userId === user.id ||
        (order.userEmail && order.userEmail.toLowerCase() === user.email.toLowerCase())
      );
    });

    if (userOrders.length === 0) {
      ordersList.innerHTML =
        '<div class="empty-state-box">' +
        '<div class="empty-state-icon">&#128230;</div>' +
        "<h3>No orders placed yet</h3>" +
        "<p>Explore our restaurants and place your first order to see it tracked here.</p>" +
        '<a href="restaurants.html" class="btn btn-primary">Browse Restaurants</a>' +
        "</div>";
      return;
    }

    ordersList.innerHTML = userOrders
      .map(function (order) {
        const itemsHtml = order.items
          .map(function (item) {
            return (
              '<div class="order-item-row">' +
              "<span>" +
              item.name +
              " &times; " +
              item.quantity +
              "</span>" +
              "<strong>" +
              window.FoodieHub.formatPrice(item.price * item.quantity) +
              "</strong>" +
              "</div>"
            );
          })
          .join("");

        return (
          '<article class="order-card">' +
          '<div class="order-card-header">' +
          "<div>" +
          '<div class="order-id">' +
          order.orderId +
          "</div>" +
          '<div class="order-date">' +
          formatOrderDate(order.createdAt) +
          "</div>" +
          "</div>" +
          '<span class="order-status-badge">' +
          order.status +
          "</span>" +
          "</div>" +
          '<div class="order-items-summary">' +
          itemsHtml +
          "</div>" +
          '<div class="order-card-footer">' +
          "<span>Delivered to: <strong>" +
          (order.deliveryAddress || "Default Address") +
          "</strong></span>" +
          '<span class="order-total">Total: ' +
          window.FoodieHub.formatPrice(order.total) +
          "</span>" +
          "</div>" +
          "</article>"
        );
      })
      .join("");
  }

  /**
   * Initialize Profile page: guard auth state, populate form, handle updates and logout.
   */
  function initProfilePage() {
    const profileContent = document.getElementById("profile-content");
    const guestPrompt = document.getElementById("profile-guest-prompt");

    if (!profileContent || !guestPrompt) {
      return;
    }

    const currentUser = window.FoodieHub.getCurrentUser();

    if (!currentUser) {
      profileContent.classList.add("hidden");
      guestPrompt.classList.remove("hidden");
      return;
    }

    guestPrompt.classList.add("hidden");
    profileContent.classList.remove("hidden");

    const avatarEl = document.getElementById("profile-avatar-initial");
    const headerNameEl = document.getElementById("profile-header-name");
    const headerMetaEl = document.getElementById("profile-header-meta");
    const nameInput = document.getElementById("profile-name");
    const emailInput = document.getElementById("profile-email");
    const phoneInput = document.getElementById("profile-phone");
    const addressInput = document.getElementById("profile-address");
    const profileForm = document.getElementById("profile-form");
    const profileAlert = document.getElementById("profile-alert");
    const logoutBtn = document.getElementById("profile-logout-btn");

    function populateHeader(user) {
      if (avatarEl) avatarEl.textContent = user.fullName.charAt(0).toUpperCase();
      if (headerNameEl) headerNameEl.textContent = user.fullName;
      if (headerMetaEl) headerMetaEl.textContent = user.email + " • " + user.phone;
    }

    function showProfileAlert(message, type) {
      if (!profileAlert) {
        return;
      }
      if (!message) {
        profileAlert.className = "alert hidden";
        profileAlert.textContent = "";
        return;
      }
      profileAlert.className = "alert alert-" + (type === "success" ? "success" : "error");
      profileAlert.textContent = message;
    }

    populateHeader(currentUser);
    if (nameInput) nameInput.value = currentUser.fullName;
    if (emailInput) emailInput.value = currentUser.email;
    if (phoneInput) phoneInput.value = currentUser.phone;
    if (addressInput) addressInput.value = currentUser.address || "";

    // Render user's order history
    renderOrderHistory(currentUser);

    // Handle profile update submission
    if (profileForm) {
      profileForm.addEventListener("submit", function (event) {
        event.preventDefault();
        showProfileAlert("", "");

        const updatedName = nameInput.value.trim();
        const updatedPhone = phoneInput.value.trim();
        const updatedAddress = addressInput.value.trim();

        if (updatedName.length < 2) {
          showProfileAlert("Please enter a valid full name (at least 2 characters).", "error");
          return;
        }

        const phoneDigits = updatedPhone.replace(/[\s\-()+]/g, "");
        if (!/^\d{10,13}$/.test(phoneDigits)) {
          showProfileAlert("Please enter a valid 10-digit phone number.", "error");
          return;
        }

        const users = window.FoodieHub.getUsers();
        const userIndex = users.findIndex(function (u) {
          return u.email.toLowerCase() === currentUser.email.toLowerCase();
        });

        let latestUser = Object.assign({}, currentUser, {
          fullName: updatedName,
          phone: updatedPhone,
          address: updatedAddress
        });

        if (userIndex !== -1) {
          users[userIndex].fullName = updatedName;
          users[userIndex].phone = updatedPhone;
          users[userIndex].address = updatedAddress;
          window.FoodieHub.saveUsers(users);
          latestUser = users[userIndex];
        }

        window.FoodieHub.refreshCurrentUserSession(latestUser);
        window.FoodieHub.updateNavbarAuth();
        populateHeader(latestUser);

        showProfileAlert("Profile updated successfully!", "success");
        window.FoodieHub.showToast("Profile details saved.", "success");
      });
    }

    // Handle profile page logout
    if (logoutBtn) {
      logoutBtn.addEventListener("click", function () {
        window.FoodieHub.logoutUser();
        window.location.href = "login.html";
      });
    }
  }

  document.addEventListener("DOMContentLoaded", initProfilePage);
})();
