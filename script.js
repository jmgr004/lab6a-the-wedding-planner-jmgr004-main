document.getElementById('planButton').addEventListener('click', function() {
  let guests = parseInt(prompt("How many guests do you have?"));
let tables = parseInt(prompt("How many tables do you want?"));
let guestsPerTable = Math.floor(guests / tables);
let remainingGuests = guests % tables;

alert("with " + guests + " guests and " + tables + " tables:")

alert("You will have " + remainingGuests + " tables with " + (guestsPerTable + 1) + " guests, and " + (tables - remainingGuests) + " tables with " + guestsPerTable + " guests.")
});


