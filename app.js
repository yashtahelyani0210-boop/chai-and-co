
// =====================================
// CHAI & CO. - WEBSITE FUNCTIONALITY
// =====================================

// 1. MOBILE NAVIGATION DRAWER
function toggleDrawer(forceState) {
  const drawer = document.getElementById("drawer");

  if (!drawer) return;

  const isOpen = typeof forceState === "boolean"
    ? forceState
    : !drawer.classList.contains("open");

  drawer.classList.toggle("open", isOpen);
  document.body.classList.toggle("drawer-open", isOpen);

  const burger = document.querySelector(".topbar .burger");

  if (burger) {
    burger.setAttribute("aria-expanded", String(isOpen));
    burger.innerHTML = isOpen ? "&times;" : "&#9776;";
  }
}

// Close drawer using Escape key
document.addEventListener("keydown", function(e) {
  if (e.key === "Escape") {
    toggleDrawer(false);

    document.querySelectorAll(".modal.open").forEach(modal => {
      modal.classList.remove("open");
    });
  }
});

// Close drawer after clicking a navigation link
document.addEventListener("DOMContentLoaded", function() {
  document.querySelectorAll(".drawer-links a").forEach(link => {
    link.addEventListener("click", function() {
      toggleDrawer(false);
    });
  });

  // Prevent background scrolling when drawer is open
  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function(e) {
      if (e.target === modal) {
        closeModal(modal.id);
      }
    });
  });

  // Prevent booking for past dates
  const dateField = document.getElementById("bDate");

  if (dateField) {
    const today = new Date();
    const localToday = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateField.min = localToday;
  }
});


// 2. RESERVATION MODAL
function openModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.add("open");
    document.body.classList.add("modal-open");
  }
}

function closeModal(id) {
  const modal = document.getElementById(id);

  if (modal) {
    modal.classList.remove("open");
  }

  if (!document.querySelector(".modal.open")) {
    document.body.classList.remove("modal-open");
  }
}


// 3. MENU CATEGORY FILTER
function filterMenu(category, btn) {
  const buttons = document.querySelectorAll(".filter-btn");

  buttons.forEach(button => {
    button.classList.remove("active");
  });

  if (btn) {
    btn.classList.add("active");
  }

  const items = document.querySelectorAll(".menu-list-item");

  items.forEach(item => {
    const itemCategory = item.getAttribute("data-cat");

    item.style.display =
      category === "all" || itemCategory === category
        ? "flex"
        : "none";
  });
}


// 4. INSTAGRAM PROFILE
function openInstagram() {
  window.open(
    "https://www.instagram.com/chai_n_co._india/",
    "_blank",
    "noopener,noreferrer"
  );
}


// 5. WHATSAPP RESERVATION
function sendBooking(e) {
  e.preventDefault();

  const name = document.getElementById("bName")?.value.trim();
  const phone = document.getElementById("bPhone")?.value.trim() || "";
  const guests = document.getElementById("bGuests")?.value;
  const date = document.getElementById("bDate")?.value;
  const time = document.getElementById("bTime")?.value;
  const requests =
    document.getElementById("bRequests")?.value.trim() || "None";

  if (!name || !guests || !date || !time) {
    alert("Please complete all required reservation details.");
    return;
  }

  const selectedDate = new Date(date + "T00:00:00");
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectedDate < today) {
    alert("Please select today or a future date.");
    return;
  }

  const message =
    "Hello Chai & Co.! I would like to request a table reservation.\n\n" +
    "Name: " + name + "\n" +
    "Contact: " + (phone || "Not provided") + "\n" +
    "Guests: " + guests + "\n" +
    "Date: " + date + "\n" +
    "Time: " + time + "\n" +
    "Special Requests: " + requests + "\n\n" +
    "Please confirm availability. Thank you!";

  const whatsappURL =
    "https://wa.me/917974417500?text=" +
    encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");

  closeModal("reserveModal");
}
