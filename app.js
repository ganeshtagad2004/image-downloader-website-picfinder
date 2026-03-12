// ============================================
// PICFINDER - IMAGE SEARCH APPLICATION
// Main search, gallery, and download logic
// ============================================

// Authentication check - redirect if not logged in
if (!localStorage.getItem("loggedInUser")) {
  window.location.href = "login.html";
}

// ============ DOM ELEMENTS ============
const imageBox = document.querySelector(".images");
const loadmoreBtn = document.querySelector("#btn");
const searchInput = document.querySelector("#searchInput");
const searchBtn = document.querySelector(".searchBtn");
const lightBox = document.querySelector(".light-box");
const closeBtn = lightBox.querySelector(".fa-xmark");
const downloadBtn = lightBox.querySelector(".fa-download");
const api = document.querySelector("#api");
const emptyMessage = document.getElementById("emptyMessage");

// ============ API KEYS & CONFIG ============
const pexelApiKey = "Su3lhzflU6mYsBsVqqfdXFP7kuoQaMGpH7PrJVYOzx8wLmQlUjOYf8VF";
const splashApiKey = "2BsfBnNAfcAGF3oX4F_fRIlYnOXYBGYyJpeHfo8AWp4";
const perPage = 20;

// ============ STATE VARIABLES ============
let currentPageP = 1;
let currentPageS = 1;
let searchTerm = null;
let isLoading = false;

/**
 * Show or hide the empty search message
 * @param {boolean} show - Whether to show the message
 */
function showEmptyMessage(show) {
  if (emptyMessage) {
    emptyMessage.style.display = show ? "flex" : "none";
  }
}

/**
 * Search images by category - triggered by category card clicks
 * Auto-populates search input and triggers search
 * @param {string} category - Category name (nature, animals, etc.)
 */
function searchCategory(category) {
  searchInput.value = category;
  loadSearchImages();
  document.querySelector(".gallery").scrollIntoView({ behavior: "smooth" });
}

/**
 * Download image to user's device
 * Creates blob from image URL and triggers browser download
 * @param {string} url - Image URL to download
 */
async function downloadImg(url) {
  try {
    const res = await fetch(url);
    const blob = await res.blob();

    const aTag = document.createElement("a");
    aTag.href = URL.createObjectURL(blob);
    aTag.download = `picfinder-${Date.now()}.jpg`;
    document.body.appendChild(aTag);
    aTag.click();
    aTag.remove();
  } catch (err) {
    alert("Failed to download image. Please try again.");
  }
}

/**
 * Display image preview in lightbox modal
 * @param {string} photographer - Photographer name
 * @param {string} imgURL - Image URL to preview
 */
function showLightBox(photographer, imgURL) {
  lightBox.querySelector("img").src = imgURL;
  lightBox.querySelector("span").textContent = photographer;
  downloadBtn.dataset.img = imgURL;
  lightBox.style.display = "block";
}

/**
 * Generate HTML for Pexels gallery cards
 * Creates Pinterest-style image cards with photographer info and download button
 * @param {Array} images - Array of image objects from Pexels API
 */
function generateHTMLPexels(images) {
  imageBox.innerHTML += images
    .map(
      (image) => `
<li class="card">
<img src="${image.src.large2x}" 
onclick="showLightBox('${image.photographer}','${image.src.large2x}')"
alt="Photography by ${image.photographer}">

<div class="details">
<div class="photographer">
<i class="fa-solid fa-camera"></i>
<span>${image.photographer}</span>
</div>

<button onclick="downloadImg('${image.src.large2x}');event.stopPropagation();" title="Download">
<i class="fa-solid fa-download"></i>
</button>
</div>
</li>
`
    )
    .join("");
}

/**
 * Generate HTML for Unsplash gallery cards
 * Creates Pinterest-style image cards with photographer info and download button
 * @param {Array} images - Array of image objects from Unsplash API
 */
function generateHTMLSplash(images) {
  imageBox.innerHTML += images
    .map(
      (image) => `
<li class="card">
<img src="${image.urls.regular}" 
onclick="showLightBox('${image.user.name}','${image.urls.regular}')"
alt="Photography by ${image.user.name}">

<div class="details">
<div class="photographer">
<i class="fa-solid fa-camera"></i>
<span>${image.user.name}</span>
</div>

<button onclick="downloadImg('${image.urls.regular}');event.stopPropagation();" title="Download">
<i class="fa-solid fa-download"></i>
</button>
</div>
</li>
`
    )
    .join("");
}

/**
 * Fetch and display curated/search results from Pexels API
 * Updates loading state and handles errors
 * @param {string} url - Pexels API endpoint URL
 */
async function getImagesPexels(url) {
  try {
    isLoading = true;
    loadmoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
    loadmoreBtn.disabled = true;

    const res = await fetch(url, {
      headers: { Authorization: pexelApiKey },
    });

    if (!res.ok) throw new Error("Failed to fetch from Pexels");

    const data = await res.json();
    
    if (data.photos && data.photos.length > 0) {
      generateHTMLPexels(data.photos);
      showEmptyMessage(false);
    } else {
      showEmptyMessage(true);
    }

    loadmoreBtn.textContent = "Load More Images";
    loadmoreBtn.disabled = false;
  } catch (err) {
    console.error("Error loading Pexels images:", err);
    alert("Error loading images. Please try again.");
    loadmoreBtn.textContent = "Load More Images";
    loadmoreBtn.disabled = false;
  } finally {
    isLoading = false;
  }
}

/**
 * Fetch and display curated images from Unsplash API
 * Updates loading state and handles errors
 * @param {string} url - Unsplash API endpoint URL
 */
async function getImagesSplash(url) {
  try {
    isLoading = true;
    loadmoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
    loadmoreBtn.disabled = true;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to fetch from Unsplash");

    const data = await res.json();
    
    if (Array.isArray(data) && data.length > 0) {
      generateHTMLSplash(data);
      showEmptyMessage(false);
    } else {
      showEmptyMessage(true);
    }

    loadmoreBtn.textContent = "Load More Images";
    loadmoreBtn.disabled = false;
  } catch (err) {
    console.error("Error loading Unsplash images:", err);
    alert("Error loading images. Please try again.");
    loadmoreBtn.textContent = "Load More Images";
    loadmoreBtn.disabled = false;
  } finally {
    isLoading = false;
  }
}

/**
 * Fetch and display search results from Unsplash API
 * Updates loading state and handles errors
 * @param {string} url - Unsplash search API endpoint URL
 */
async function getImagesSplashSearch(url) {
  try {
    isLoading = true;
    loadmoreBtn.innerHTML = '<i class="fa-solid fa-spinner fa-spin"></i> Loading...';
    loadmoreBtn.disabled = true;

    const res = await fetch(url);
    if (!res.ok) throw new Error("Failed to search Unsplash");

    const data = await res.json();
    
    if (data.results && data.results.length > 0) {
      generateHTMLSplash(data.results);
      showEmptyMessage(false);
    } else {
      showEmptyMessage(true);
    }

    loadmoreBtn.textContent = "Load More Images";
    loadmoreBtn.disabled = false;
  } catch (err) {
    console.error("Error searching Unsplash:", err);
    alert("Error loading images. Please try again.");
    loadmoreBtn.textContent = "Load More Images";
    loadmoreBtn.disabled = false;
  } finally {
    isLoading = false;
  }
}

/**
 * Load next page of images (pagination)
 * Detects current API and search state to fetch appropriate results
 */
function loadmoreImages() {
  if (isLoading) return; // Prevent multiple simultaneous requests

  if (api.value === "pexels") {
    currentPageP++;

    let url = searchTerm
      ? `https://api.pexels.com/v1/search?query=${searchTerm}&page=${currentPageP}&per_page=${perPage}`
      : `https://api.pexels.com/v1/curated?page=${currentPageP}&per_page=${perPage}`;

    getImagesPexels(url);
  } else {
    currentPageS++;

    let url = searchTerm
      ? `https://api.unsplash.com/search/photos?page=${currentPageS}&query=${searchTerm}&per_page=${perPage}&client_id=${splashApiKey}`
      : `https://api.unsplash.com/photos?page=${currentPageS}&per_page=${perPage}&client_id=${splashApiKey}`;

    searchTerm
      ? getImagesSplashSearch(url)
      : getImagesSplash(url);
  }
}

/**
 * Search and display images based on user input
 * Validates input, clears previous results, and fetches new images
 */
function loadSearchImages() {
  const searchValue = searchInput.value.trim();
  
  // Validate search input
  if (searchValue === "") {
    alert("Please enter a search term");
    showEmptyMessage(true);
    imageBox.innerHTML = "";
    return;
  }

  if (isLoading) return; // Prevent multiple simultaneous requests

  searchTerm = searchValue;
  imageBox.innerHTML = "";
  showEmptyMessage(false);

  if (api.value === "pexels") {
    currentPageP = 1;
    getImagesPexels(
      `https://api.pexels.com/v1/search?query=${searchTerm}&page=1&per_page=${perPage}`
    );
  } else {
    currentPageS = 1;
    getImagesSplashSearch(
      `https://api.unsplash.com/search/photos?page=1&query=${searchTerm}&per_page=${perPage}&client_id=${splashApiKey}`
    );
  }
}

/**
 * Handle API selection change
 * Switches between Pexels and Unsplash, clears gallery, loads new images
 */
function handleApiChange() {
  imageBox.innerHTML = "";
  searchInput.value = "";
  searchTerm = null;
  showEmptyMessage(false);
  currentPageP = 1;
  currentPageS = 1;

  if (api.value === "splash") {
    searchInput.placeholder = "Search images in Unsplash...";
    getImagesSplash(
      `https://api.unsplash.com/photos?page=1&per_page=${perPage}&client_id=${splashApiKey}`
    );
  } else {
    searchInput.placeholder = "Search images in Pexels...";
    getImagesPexels(
      `https://api.pexels.com/v1/curated?page=1&per_page=${perPage}`
    );
  }
}

/**
 * Initialize application - load initial batch of curated images
 */
function initializeApp() {
  getImagesPexels(
    `https://api.pexels.com/v1/curated?page=${currentPageP}&per_page=${perPage}`
  );
}

/**
 * Handle Enter key in search input
 * Allows user to search by pressing Enter instead of clicking button
 */
function handleSearchKeypress(event) {
  if (event.key === "Enter") {
    event.preventDefault();
    loadSearchImages();
  }
}

// ============ EVENT LISTENERS ============

// Load more button click
loadmoreBtn.addEventListener("click", loadmoreImages);

// Search button click
searchBtn.addEventListener("click", loadSearchImages);

// Search input Enter key
searchInput.addEventListener("keypress", handleSearchKeypress);

// Close lightbox
closeBtn.addEventListener("click", () => {
  lightBox.style.display = "none";
});

// Download from lightbox
downloadBtn.addEventListener("click", (e) => {
  downloadImg(e.target.dataset.img);
});

// API selection change
api.addEventListener("change", handleApiChange);

// ============ INITIALIZATION ============
initializeApp();
