// Guest constructor
function Guest(name, room, duration) {
  this.name = name;
  this.room = room;
  this.duration = duration;
}

// Select the guest list container
const guestList = document.querySelector(".guest-list");

// Listen for clicks on any "Check Out" button
guestList.addEventListener("click", function (e) {
  // Check if the clicked element has the class "checkout-btn"
  if (e.target.classList.contains("checkout-btn")) {
    // Find the closest parent element with the class "guest-card"
    const card = e.target.closest(".guest-card");

    // If a guest card was found, remove it from the DOM
    if (card) {
      const roomText = card.querySelector("p").textContent; // e.g., "Room: 101"
      const roomNumber = parseInt(roomText.replace("Room: ", ""));
      const index = guests.findIndex((g) => g.room === roomNumber);
      if (index !== -1) {
        guests.splice(index, 1); // remove from array
        renderGuests(); // re-render UI
      }
    }
  }
});

// Guest list array
const guests = [
  new Guest("Alice Johnson", 101, 2),
  new Guest("Bob Martinez", 102, 3),
  new Guest("Clara Singh", 103, 1),
  new Guest("David Kim", 104, 4),
];

renderGuests();

// Form submission handler
document
  .getElementById("checkin-form")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    // Get form values
    const firstName = document.getElementById("first-name").value.trim();
    const lastName = document.getElementById("last-name").value.trim();
    const name = `${firstName} ${lastName}`;
    const room = parseInt(document.getElementById("room-number").value);
    const duration = parseInt(document.getElementById("stay-length").value);
    const errorBox = document.getElementById("form-error");

    // Reset error message before running new validation
    errorBox.textContent = "";

    // Basic validation
    if (!firstName || !lastName || isNaN(room) || isNaN(duration)) {
      errorBox.textContent = "Please fill out all fields.";
      return;
    }

    // Check if room number is available
    const roomTaken = guests.some((g) => g.room === room);
    if (roomTaken) {
      errorBox.textContent = `Room ${room} is already occupied. Please choose another.`;
      return;
    }

    if (room < 1) {
      errorBox.textContent = "Room number must be a positive number.";
      return;
    }

    // Create and store new guest
    const newGuest = new Guest(name, room, duration);
    guests.push(newGuest);
    renderGuests();
    this.reset(); // Clear form
  });

// Render guest cards
function renderGuests() {
  const guestList = document.getElementById("guest-list");
  guestList.innerHTML = ""; // Clear previous cards

  guests.forEach((guest) => {
    // Create card container
    const card = document.createElement("div");
    card.className = "guest-card";

    // Add guest details
    card.innerHTML = `
      <h3>${guest.name}</h3>
      <p>Room: ${guest.room}</p>
      <p>Staying for ${guest.duration} night${
      guest.duration === 1 ? "" : "s"
    }</p>
      <p class="stay-message">Enjoy your stay!</p>
    `;

    // Create "Check Out" button
    const checkoutBtn = document.createElement("button");
    checkoutBtn.className = "checkout-btn";
    checkoutBtn.textContent = "Check Out";
    card.appendChild(checkoutBtn);

    // Add the card to the guest list
    guestList.appendChild(card);
  });
}
