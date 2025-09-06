
import config from "../conf/index.js";

//Implementation to extract city from query params
function getCityFromURL(search) {
  // TODO: MODULE_ADVENTURES
  // 1. Extract the city id from the URL's Query Param and return it
  const params = new URLSearchParams(search);

  const city = params.get("city");

  return city
}

//Implementation of fetch call with a paramterized input based on city
async function fetchAdventures(city) {
  // TODO: MODULE_ADVENTURES
  // 1. Fetch adventures using the Backend API and return the data
  try {
    const response = await fetch(`${config.backendEndpoint}/adventures?city=${city}`)
    const adventures = await response.json()
    return adventures
  } catch (error) {
    return null
  }
}

//Implementation of DOM manipulation to add adventures for the given city from list of adventures
function addAdventureToDOM(adventures) {
  // TODO: MODULE_ADVENTURES
  // 1. Populate the Adventure Cards and insert those details into the DOM
  adventures.forEach((adventure) => {
    const {id, category, image, name, costPerHead, duration, currency } = adventure

    const data = document.getElementById("data")

    const card = document.createElement("div")
    card.classList.add("col")

    const a = document.createElement("a")
    a.id = id
    a.href = `/detail/?adventure=${id}`
    a.style.position = "relative"

    const tile = document.createElement("div")
    tile.classList.add("activity-card", "card")

    const banner = document.createElement("div")
    banner.classList.add("category-banner")
    banner.textContent = category
    
    const img = document.createElement("img")
    img.src = image
    img.alt = id
    img.classList.add("card-img-top")

    const infoBox = document.createElement("div")
    infoBox.classList.add("card-body", "w-100")

    const info = document.createElement("div")
    info.classList.add("d-flex", "flex-column", "flex-md-row", "align-items-center", "justify-content-between", "w-100")
    
    const title = document.createElement("h5")
    title.textContent = name
    title.classList.add("card-title")

    const cost = document.createElement("p")
    cost.textContent = `${currency === "INR" ? "₹" : "$"}${costPerHead}`
    cost.classList.add("card-text")

    const info2 = document.createElement("div")
    info2.classList.add("d-flex", "flex-column", "flex-md-row", "align-items-center", "justify-content-between", "w-100")
    
    const durTitle = document.createElement("h5")
    durTitle.textContent = "Duration"
    durTitle.classList.add("card-title")

    const dur = document.createElement("p")
    dur.textContent = `${duration} Hours`
    dur.classList.add("card-text")

    info.append(title, cost)
    info2.append(durTitle, dur)

    infoBox.append(info, info2)

    tile.append(img, infoBox)

    a.append(tile, banner)

    card.append(a)

    data.append(card)
  });
}

//Implementation of filtering by duration which takes in a list of adventures, the lower bound and upper bound of duration and returns a filtered list of adventures.
function filterByDuration(list, low, high) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on Duration and return filtered list
  return list.filter((item) => item.duration >= low && item.duration <= high) || []
}

//Implementation of filtering by category which takes in a list of adventures, list of categories to be filtered upon and returns a filtered list of adventures.
function filterByCategory(list, categoryList) {
  // TODO: MODULE_FILTERS
  // 1. Filter adventures based on their Category and return filtered list
  return list.filter((item) => !!categoryList.includes(item.category)) || []
}

// filters object looks like this filters = { duration: "", category: [] };

//Implementation of combined filter function that covers the following cases :
// 1. Filter by duration only
// 2. Filter by category only
// 3. Filter by duration and category together

function filterFunction(list, filters) {
  // TODO: MODULE_FILTERS
  // 1. Handle the 3 cases detailed in the comments above and return the filtered list of adventures
  // 2. Depending on which filters are needed, invoke the filterByDuration() and/or filterByCategory() methods
  document.getElementById("data").textContent = "";
  document.getElementById("duration-select").value = filters["duration"]
  const duration = filters["duration"]?.split("-").map((val) => Number(val)) || []
  const low = duration[0]
  const high = duration[1]

  const categories = filters["category"]

  if(typeof low === "number" && typeof high === "number") {
    list = filterByDuration(list, low, high)
  }

  if(categories.length) {
    list = filterByCategory(list, categories)
  }

  // Place holder for functionality to work in the Stubs
  return list;
}

//Implementation of localStorage API to save filters to local storage. This should get called everytime an onChange() happens in either of filter dropdowns
function saveFiltersToLocalStorage(filters) {
  // TODO: MODULE_FILTERS
  // 1. Store the filters as a String to localStorage
  localStorage.setItem("filters", JSON.stringify(filters))
  return true;
}

//Implementation of localStorage API to get filters from local storage. This should get called whenever the DOM is loaded.
function getFiltersFromLocalStorage() {
  // TODO: MODULE_FILTERS
  // 1. Get the filters from localStorage and return String read as an object

  const filters = JSON.parse(localStorage.getItem("filters")) || { duration: "", category: [] }
  // Place holder for functionality to work in the Stubs
  return filters;
}

//Implementation of DOM manipulation to add the following filters to DOM :
// 1. Update duration filter with correct value
// 2. Update the category pills on the DOM

function generateFilterPillsAndUpdateDOM(filters) {
  // TODO: MODULE_FILTERS
  // 1. Use the filters given as input, update the Duration Filter value and Generate Category Pills
  const categoriesList = document.getElementById("category-list")
  const categories = filters["category"]
  categories.forEach((category) => {
    const catDiv = document.createElement("div")
    catDiv.textContent = category
    catDiv.classList.add("category-filter")
    
    const span = document.createElement("span")
    span.textContent = "x"
    span.style.marginLeft = "10px"
    span.style.cursor = "pointer"

    span.addEventListener("click", () => clearParticularCategory(category))

    catDiv.appendChild(span)

    categoriesList.append(catDiv)
  })
}

export {
  getCityFromURL,
  fetchAdventures,
  addAdventureToDOM,
  filterByDuration,
  filterByCategory,
  filterFunction,
  saveFiltersToLocalStorage,
  getFiltersFromLocalStorage,
  generateFilterPillsAndUpdateDOM,
};
