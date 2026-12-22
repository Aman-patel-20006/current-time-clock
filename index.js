//Elements
const hourMinEl = document.getElementById("hoursMin");
const secEl = document.getElementById("seconds");
const ampmEl = document.getElementById("ampm");
const dateStrEl = document.getElementById("dateStr");
const toggleBtn = document.getElementById("toggleFormat");
const resetBtn = document.getElementById("resetBtn");

let use24 = false;//falde=>12-hour with AM/PM; true=>24-hour
function pad(n) { return String(n).padStart(2, "0"); }

function updateClock() {
  const now = new Date();
   let hh = now.getHours();

  let displayHour;

  if (hh < 13) {
    displayHour = hh;
    ampmEl.textContent = "AM";
      if (hh == 0) { displayHour =12 };
  } else {
    displayHour = hh % 12;
    ampmEl.textContent = "PM";
  }
  if (use24) {
    displayHour = hh;
    ampmEl.textContent = "";
  }
  const mm = now.getMinutes();
  const ss = now.getSeconds();
  hourMinEl.textContent = pad(displayHour) + ':' + pad(mm);
  secEl.textContent = pad(ss);

  //Date string: e.g ,fri , 22 Aug 2025
  console.log(now);
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const dayName = days[now.getDay()];
  const monthName = months[now.getMonth()];
  const d = now.getDate();
  const y = now.getFullYear();
  dateStrEl.innerText = `${dayName}, ${d}  ${monthName} ${y}`;
}
// Start updates
updateClock();
const clockInterval = setInterval(updateClock, 1000);
//toggle button
toggleBtn.addEventListener("click", () => {
  use24 = !use24;

  toggleBtn.classList.toggle("active", use24);
  toggleBtn.textContent = use24 ? "12-hour" : "24-hour";
  updateClock();
});
// Reset localStorage (useful during testing)
resetBtn.addEventListener("click", () => {
  use24 = false;
  toggleBtn.classList.remove("active");
  toggleBtn.textContent = "24-hour";
  updateClock();
});
