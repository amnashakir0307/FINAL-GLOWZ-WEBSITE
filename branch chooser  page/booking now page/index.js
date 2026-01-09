// booking.js
import { supabase } from "./auth.js";

// 1️⃣ Test connection (optional)
(async () => {
  const { data, error } = await supabase.from("book_now").select("*");
  if (error) {
    console.error("Supabase connection error:", error.message);
  } else {
    console.log("Supabase connected, existing bookings:", data);
  }
})();

// 2️⃣ Form & Time Slot logic
const form = document.getElementById("salonForm");
const slots = document.querySelectorAll(".time-slot");
const timeInput = document.getElementById("selectedTime");

slots.forEach(slot => {
  slot.addEventListener("click", () => {
    slots.forEach(s => s.classList.remove("selected"));
    slot.classList.add("selected");
    timeInput.value = slot.innerText;
  });
});

// 3️⃣ Form submit
form.addEventListener("submit", async (e) => {
  e.preventDefault();

  if (!timeInput.value) {
    alert("Please select a time slot!");
    return;
  }

  // ✅ Column names must match your table exactly
  const bookingData = {
    customer_name: document.getElementById("userName").value,
    gmail: document.getElementById("userEmail").value,
    service: document.getElementById("userService").value,
    date: document.getElementById("dateInput").value,
time: timeInput.value
  };

  // Insert into Supabase
  const { data, error } = await supabase.from("book_now").insert([bookingData]);

  if (error) {
    alert("Error: " + error.message);
    console.error(error);
  } else {
    alert("Booking successful ✅");
    form.reset();
    slots.forEach(s => s.classList.remove("selected"));
    console.log("Inserted booking:", data);
  }
});

// 4️⃣ Set minimum date to today
document.getElementById('dateInput').min = new Date().toISOString().split('T')[0];
