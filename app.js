function toggleDrawer() {
  document.getElementById('drawer').classList.toggle('open');
}
function openModal(id) {
  document.getElementById(id).classList.add('open');
}
function closeModal(id) {
  document.getElementById(id).classList.remove('open');
}
function filterMenu(category, btn) {
  var buttons = document.querySelectorAll('.filter-btn');
  for (var i = 0; i < buttons.length; i++) {
    buttons[i].classList.remove('active');
  }
  btn.classList.add('active');
  var items = document.querySelectorAll('.menu-list-item');
  for (var j = 0; j < items.length; j++) {
    var itemCat = items[j].getAttribute('data-cat');
    items[j].style.display = (category === 'all' || itemCat === category) ? 'flex' : 'none';
  }
}
function sendBooking(e) {
  e.preventDefault();
  var name = document.getElementById('bName').value;
  var guests = document.getElementById('bGuests').value;
  var date = document.getElementById('bDate').value;
  var time = document.getElementById('bTime').value;
  var msg = 'Hi Chai & Co.! Table Reservation:%0A'
    + 'Name: ' + encodeURIComponent(name) + '%0A'
    + 'Guests: ' + encodeURIComponent(guests) + '%0A'
    + 'Date: ' + encodeURIComponent(date) + '%0A'
    + 'Time: ' + encodeURIComponent(time);
  window.open('https://wa.me' + msg, '_blank');
  closeModal('reserveModal');
}
