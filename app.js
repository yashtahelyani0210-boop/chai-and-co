const WHATSAPP_NUMBER = "917974417500";
const INSTAGRAM_URL = "https://www.instagram.com/chai_n_co._india/";

function toggleDrawer(forceState) {
  const drawer = document.getElementById("drawer");
  if (!drawer) return;

  const shouldOpen =
    typeof forceState === "boolean"
      ? forceState
      : !drawer.classList.contains("open");

  drawer.classList.toggle("open", shouldOpen);
  document.body.classList.toggle("drawer-open", shouldOpen);
}

function openModal(id) {
  const modal = document.getElementById(id);
  if (!modal) return;

  toggleDrawer(false);
  modal.classList.add("open");
  document.body.classList.add("modal-open");
}

function closeModal(id) {
  const modal = document.getElementById(id);
  if (modal) modal.classList.remove("open");

  if (!document.querySelector(".modal.open")) {
    document.body.classList.remove("modal-open");
  }
}

function filterMenu(category, btn) {
  document.querySelectorAll(".filter-btn").forEach(button => {
    button.classList.remove("active");
  });

  if (btn) btn.classList.add("active");

  document.querySelectorAll(".menu-list-item").forEach(item => {
    const itemCategory = item.getAttribute("data-cat");
    item.style.display =
      category === "all" || itemCategory === category ? "flex" : "none";
  });
}

function openInstagram() {
  window.open(INSTAGRAM_URL, "_blank", "noopener,noreferrer");
}

function sendBooking(event) {
  event.preventDefault();

  const name = document.getElementById("bName")?.value.trim();
  const phone = document.getElementById("bPhone")?.value.trim() || "Not provided";
  const guests = document.getElementById("bGuests")?.value;
  const date = document.getElementById("bDate")?.value;
  const time = document.getElementById("bTime")?.value;
  const requests = document.getElementById("bRequests")?.value.trim() || "None";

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
    "Phone: " + phone + "\n" +
    "Guests: " + guests + "\n" +
    "Date: " + date + "\n" +
    "Time: " + time + "\n" +
    "Special Requests: " + requests;

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
  closeModal("reserveModal");
}

document.addEventListener("DOMContentLoaded", function () {
  const dateField = document.getElementById("bDate");

  if (dateField) {
    const today = new Date();
    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    dateField.min = localDate;
  }

  document.querySelectorAll(".modal").forEach(modal => {
    modal.addEventListener("click", function (event) {
      if (event.target === modal) closeModal(modal.id);
    });
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      toggleDrawer(false);
      document.querySelectorAll(".modal.open").forEach(modal => {
        closeModal(modal.id);
      });
    }
  });
});
