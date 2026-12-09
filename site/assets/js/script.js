'use strict';
// Based on vCard script.js (MIT, codewithsadee); null guards added for removed sections.

const elementToggleFunc = function (elem) { elem.classList.toggle("active"); };

// sidebar (mobile)
const sidebar = document.querySelector("[data-sidebar]");
const sidebarBtn = document.querySelector("[data-sidebar-btn]");
if (sidebar && sidebarBtn) {
  sidebarBtn.addEventListener("click", function () {
    elementToggleFunc(sidebar);
    const open = sidebar.classList.contains("active");
    sidebarBtn.setAttribute("aria-expanded", open);
    sidebarBtn.querySelector("span").textContent = open ? "Hide Contacts" : "Show Contacts";
    sidebarBtn.setAttribute("aria-label", open ? "Hide contacts" : "Show contacts");
  });
}

// project filter
const select = document.querySelector("[data-select]");
const selectItems = document.querySelectorAll("[data-select-item]");
const selectValue = document.querySelector("[data-selecct-value]");
const filterBtn = document.querySelectorAll("[data-filter-btn]");
const filterItems = document.querySelectorAll("[data-filter-item]");

const filterFunc = function (selectedValue) {
  filterItems.forEach(function (item) {
    item.classList.toggle("active", selectedValue === "all" || selectedValue === item.dataset.category);
  });
};

if (select) {
  select.addEventListener("click", function () { elementToggleFunc(this); });
  selectItems.forEach(function (btn) {
    btn.addEventListener("click", function () {
      selectValue.innerText = this.innerText;
      elementToggleFunc(select);
      filterFunc(this.innerText.toLowerCase());
    });
  });
}

let lastClickedBtn = filterBtn[0];
filterBtn.forEach(function (btn) {
  btn.addEventListener("click", function () {
    if (selectValue) selectValue.innerText = this.innerText;
    filterFunc(this.innerText.toLowerCase());
    lastClickedBtn.classList.remove("active");
    this.classList.add("active");
    lastClickedBtn = this;
  });
});

// page navigation
const navigationLinks = document.querySelectorAll("[data-nav-link]");
const pages = document.querySelectorAll("[data-page]");

const showPage = function (name, scroll) {
  pages.forEach(function (page) { page.classList.toggle("active", page.dataset.page === name); });
  navigationLinks.forEach(function (link) {
    const on = link.textContent.trim().toLowerCase() === name;
    link.classList.toggle("active", on);
    if (on) link.setAttribute("aria-current", "page"); else link.removeAttribute("aria-current");
  });
  if (scroll) window.scrollTo(0, 0);
};

navigationLinks.forEach(function (link) {
  link.addEventListener("click", function () {
    const name = this.textContent.trim().toLowerCase();
    showPage(name, true);
    history.replaceState(null, "", "#" + name);
  });
});

const initial = location.hash.slice(1).toLowerCase();
if (initial && document.querySelector('[data-page="' + initial + '"]')) showPage(initial, false);
else showPage("about", false);
