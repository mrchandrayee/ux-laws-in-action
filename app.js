const navItems = [...document.querySelectorAll(".nav-item")];
navItems.forEach(button => button.addEventListener("click", () => {
  document.getElementById(button.dataset.target).scrollIntoView({ behavior: "smooth" });
  navItems.forEach(item => item.classList.toggle("active", item === button));
}));

const rowSlider = document.getElementById("row-size");
rowSlider.addEventListener("input", () => {
  const value = Number(rowSlider.value);
  document.getElementById("row-size-value").textContent = `${value} px`;
  document.getElementById("row-size-label").textContent = `${value}PX`;
  document.getElementById("slips-large").textContent = value >= 44 ? "0" : value >= 36 ? "1" : "3";
  document.querySelector(".roomy .menu-list").style.setProperty("--row-height", `${Math.max(4, value / 5)}px`);
});

const iconSlider = document.getElementById("icon-size");
iconSlider.addEventListener("input", () => {
  const value = Number(iconSlider.value);
  document.getElementById("icon-size-value").textContent = `${value} px`;
  document.querySelector(".simple-camera").style.setProperty("--camera-size", `${value * 1.33}px`);
});

document.querySelectorAll(".recent").forEach(item => item.addEventListener("click", () => {
  document.querySelectorAll(".recent").forEach(button => button.classList.toggle("active", button === item));
  document.querySelector(".active-input").innerHTML = `⌕ &nbsp; ${item.innerText}`;
}));

const addTask = document.getElementById("add-task");
const tip = document.getElementById("tip-bubble");
let tipUsed = false;
addTask.addEventListener("click", () => {
  tip.classList.toggle("hidden");
  if (!tipUsed) {
    document.getElementById("tip-taps").textContent = "0";
    tipUsed = true;
  }
  addTask.textContent = tip.classList.contains("hidden") ? "+" : "✓";
});

function makePeopleGrid(id, yesCount) {
  const grid = document.getElementById(id);
  for (let i = 0; i < 100; i++) {
    const dot = document.createElement("span");
    dot.className = `person-dot${i < yesCount ? " yes" : ""}`;
    grid.appendChild(dot);
  }
}
makePeopleGrid("people-off", 42);
makePeopleGrid("people-on", 82);

function setToggle(button, on, countId, gridId) {
  button.classList.toggle("on", on);
  button.setAttribute("aria-pressed", String(on));
  const count = on ? 82 : 42;
  document.getElementById(countId).textContent = count;
  [...document.getElementById(gridId).children].forEach((dot, i) => dot.classList.toggle("yes", i < count));
}
document.getElementById("toggle-off").addEventListener("click", () => {
  const button = document.getElementById("toggle-off");
  setToggle(button, !button.classList.contains("on"), "off-count", "people-off");
});
document.getElementById("toggle-on").addEventListener("click", () => {
  const button = document.getElementById("toggle-on");
  setToggle(button, !button.classList.contains("on"), "on-count", "people-on");
});

const sections = [...document.querySelectorAll(".law-section")];
const observer = new IntersectionObserver(entries => {
  const visible = entries.filter(entry => entry.isIntersecting).sort((a,b) => b.intersectionRatio-a.intersectionRatio)[0];
  if (!visible) return;
  navItems.forEach(item => item.classList.toggle("active", item.dataset.target === visible.target.id));
}, { rootMargin: "-20% 0px -65% 0px", threshold: [0, .2, .5] });
sections.forEach(section => observer.observe(section));
