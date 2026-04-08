function getParameter(param) {
   const urlParams = new URLSearchParams(window.location.search);
   return urlParams.get(param);
}

function loadPage(page) {
   fetch(page + ".html")
      .then(response => response.text())
      .then(data => {
         document.getElementById("content").innerHTML = data;
      })
      .catch(() => {
         document.getElementById("content").innerHTML =
            "<h2>Halaman tidak ditemukan</h2>";
      });
}

function setActiveMenu(page) {
   const links = document.querySelectorAll("nav a");

   links.forEach(link => {
      link.classList.remove("active");

      if (link.getAttribute("href") === "index.html?p=" + page) {
         link.classList.add("active");
      }
   });
}

window.onload = function () {
   let page = getParameter("p");

   if (!page) {
      page = "home";
   }

   loadPage(page);
   setActiveMenu(page);
};

function filterCoffee(category) {
   const items = document.querySelectorAll('.coffee-item');

   items.forEach(item => {
      if (category === 'all') {
         item.style.display = 'block';
      } else {
         if (item.classList.contains(category)) {
            item.style.display = 'block';
         } else {
            item.style.display = 'none';
         }
      }
   });
}

function toggleDarkMode() {
   document.body.classList.toggle("dark");
}

function goToPage(page) {
   window.location.href = "index.html?p=" + page;
}

/* ================= MODAL ================= */

let images = [];
let currentIndex = 0;

function showDetail(name, desc, imgs, location, rating) {
   const modal = document.getElementById("modal");

   modal.style.display = "flex"; // buka modal
   document.body.classList.add("modal-open"); // lock scroll

   images = imgs;
   currentIndex = 0;

   document.getElementById("modal-img").src = images[currentIndex];
   document.getElementById("modal-title").innerText = name;
   document.getElementById("modal-desc").innerText = desc;
   document.getElementById("modal-location").innerText = "📍 " + location;
   document.getElementById("modal-rating").innerText = "⭐ " + rating;

   document.getElementById("map-link").href =
      "https://www.google.com/maps/search/" + encodeURIComponent(location);
}

function closeModal() {
   const modal = document.getElementById("modal");

   modal.style.display = "none"; // tutup modal
   document.body.classList.remove("modal-open"); // aktifkan scroll lagi
}

function nextImage(event) {
   event.stopPropagation();
   currentIndex = (currentIndex + 1) % images.length;
   document.getElementById("modal-img").src = images[currentIndex];
}

function prevImage(event) {
   event.stopPropagation();
   currentIndex = (currentIndex - 1 + images.length) % images.length;
   document.getElementById("modal-img").src = images[currentIndex];
}

/* KLIK LUAR MODAL */
function outsideClick(event) {
   const modalContent = document.querySelector(".modal-content");

   if (!modalContent.contains(event.target)) {
      closeModal();
   }
}

/* ================= NAVBAR MOBILE ================= */

document.addEventListener("DOMContentLoaded", function () {
   const toggle = document.getElementById('menu-toggle');
   const nav = document.getElementById('nav-menu');

   if (toggle && nav) {
      toggle.addEventListener('click', () => {
         nav.classList.toggle('active');
      });
   }
});