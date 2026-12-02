// Plain JavaScript: everything that reacts to clicks, typing and scrolling.
import { profile, projects } from "../data/portfolio";
const $ = (q) => document.querySelector(q);

// 1. Fill hero text from the data file
$("#hero-name").textContent = profile.name;
$("#hero-bio").textContent = profile.bio;
$("#year").textContent = new Date().getFullYear();

// 2. Typing effect
let r = 0, i = 0, deleting = false;
function type() {
  const word = profile.roles[r];
  i += deleting ? -1 : 1;
  $("#typed").textContent = word.slice(0, i);
  if (!deleting && i === word.length) { deleting = true; return setTimeout(type, 1200); }
  if (deleting && i === 0) { deleting = false; r = (r + 1) % profile.roles.length; }
  setTimeout(type, deleting ? 40 : 90);
}
type();

// 3. Dark / light theme (saved in localStorage)
$("#theme-btn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  document.documentElement.dataset.theme = next;
  try { localStorage.setItem("dp_theme", next); } catch (e) {}
});

// 4. Mobile menu
$("#menu-btn").addEventListener("click", () => {
  const open = $("#menu").classList.toggle("open");
  $("#menu-btn").setAttribute("aria-expanded", open);
});
$("#menu").addEventListener("click", () => { $("#menu").classList.remove("open"); });

// 5. Highlight the link of the section you are viewing
window.addEventListener("scroll", () => {
  document.querySelectorAll("section[id]").forEach((sec) => {
    const link = document.querySelector('#menu a[href="#' + sec.id + '"]');
    if (!link) return;
    const top = sec.getBoundingClientRect().top;
    link.classList.toggle("active", top < 120 && top + sec.offsetHeight > 120);
  });
});

// 6. Project filter + search (cards are read at click time, so it works after React draws them)
let tab = "all", text = "";
function applyFilters() {
  const cards = document.querySelectorAll(".project-card");
  let shown = 0;
  cards.forEach((c) => {
    const ok = (tab === "all" || c.dataset.category === tab) && c.dataset.search.includes(text);
    c.classList.toggle("hidden", !ok);
    if (ok) shown++;
  });
  $("#count").textContent = "Showing " + shown + " of " + cards.length + " projects";
  $("#empty").hidden = shown !== 0;
}
$("#count").textContent = "Showing " + projects.length + " of " + projects.length + " projects";
document.querySelectorAll(".tab").forEach((b) => b.addEventListener("click", () => {
  document.querySelectorAll(".tab").forEach((x) => x.classList.remove("active"));
  b.classList.add("active");
  tab = b.dataset.filter;
  applyFilters();
}));
$("#search").addEventListener("input", (e) => { text = e.target.value.trim().toLowerCase(); applyFilters(); });

// 7. Contact form validation
function validateForm(name, email, message) {
  const errors = {};
  if (name.trim().length < 2) errors.name = "Please enter your name (at least 2 characters).";
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) errors.email = "Enter a valid email address.";
  if (message.trim().length < 10) errors.message = "Message must be at least 10 characters.";
  return errors;
}
$("#form").addEventListener("submit", (e) => {
  e.preventDefault();
  const name = $("#name").value, email = $("#email").value, message = $("#message").value;
  const errors = validateForm(name, email, message);
  ["name", "email", "message"].forEach((f) => { $("#err-" + f).textContent = errors[f] || ""; });
  $("#thanks").hidden = true;
  if (Object.keys(errors).length) return;
  try { localStorage.setItem("dp_last_message", JSON.stringify({ name, email, message })); } catch (err) {}
  $("#thanks").hidden = false;
  window.location.href = "mailto:" + profile.email + "?subject=" + encodeURIComponent("Portfolio message from " + name) +
    "&body=" + encodeURIComponent(message + "\n\n" + name + " (" + email + ")");
});
