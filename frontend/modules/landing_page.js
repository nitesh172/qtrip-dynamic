import config from "../conf/index.js";

async function init() {
  //Fetches list of all cities along with their images and description
  let cities = await fetchCities();

  //Updates the DOM with the cities
  cities.forEach((key) => {
    addCityToDOM(key.id, key.city, key.description, key.image);
  });
}

//Implementation of fetch call
async function fetchCities() {
  // TODO: MODULE_CITIES
  // 1. Fetch cities using the Backend API and return the data
  try {
    const response = await fetch(`${config.backendEndpoint}/cities`)
    const cities = await response.json()
    return cities
  } catch (error) {
    return null
  }
}

//Implementation of DOM manipulation to add cities
function addCityToDOM(id, city, description, image) {
  // TODO: MODULE_CITIES
  // 1. Populate the City details and insert those details into the DOM

  const data = document.getElementById("data")

  const card = document.createElement("div")
  card.classList.add("col")

  const a = document.createElement("a")
  a.id = id
  a.href = `pages/adventures/?city=${id}`

  const tile = document.createElement("div")
  tile.classList.add("tile")
  
  const img = document.createElement("img")
  img.src = image
  img.alt = id

  const info = document.createElement("div")
  info.classList.add("d-flex", "tile-text", "flex-column", "align-items-center", "justify-content-end")
  
  const title = document.createElement("div")
  title.textContent = city

  const placesNumber = document.createElement("div")
  placesNumber.textContent = description

  info.append(title, placesNumber)

  tile.append(img, info)

  a.append(tile)

  card.append(a)

  data.append(card)
}

export { init, fetchCities, addCityToDOM };
