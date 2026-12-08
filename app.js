function toggleDrawer() {
  var d = document.getElementById("drawer");
  if (d) d.classList.toggle("open");
}

function openModal(id) {
  var m = document.getElementById(id);
  if (m) m.classList.add("open");
}

function closeModal(id) {
  var m = document.getElementById(id);
  if (m) m.classList.remove("open");
}

function filterMenu(category, btn) {
  var buttons = document.querySelectorAll(".filter-btn");
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove("active");
  }
  if (btn) btn.classList.add("active");

  var items = document.querySelectorAll(".menu-list-item");
  for (var j = 0; j < items.length; j++) {
    var itemCat = items[j].getAttribute("data-cat");
    items[j].style.display = (category === "all" || itemCat === category) ? "flex" : "none";
  }
}

function sendBooking(e) {
  e.preventDefault();
  var name = document.getElementById("bName").value;
  var guests = document.getElementById("bGuests").value;
  var date = document.getElementById("bDate").value;
  var time = document.getElementById("bTime").value;
  var msg = "Hi Chai & Co.! I would like to reserve a table.\n"
    + "• Name: " + name + "\n"
    + "• Guests: " + guests + "\n"
    + "• Date: " + date + "\n"
    + "• Time: " + time;
  var waUrl = "https://whatsapp.com" + encodeURIComponent(msg);
  window.open(waUrl, "_blank");
  closeModal("reserveModal");
}
