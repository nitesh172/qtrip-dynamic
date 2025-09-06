import config from "../conf/index.js";

//Implementation to extract adventure ID from query params
function getAdventureIdFromURL(search) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Get the Adventure Id from the URL
  const params = new URLSearchParams(search);

  const adventureId = params.get("adventure");

  return adventureId
}
//Implementation of fetch call with a paramterized input based on adventure ID
async function fetchAdventureDetails(adventureId) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Fetch the details of the adventure by making an API call
  try {
    const response = await fetch(`${config.backendEndpoint}/adventures/detail?adventure=${adventureId}`)
    const adventureDetail = await response.json()
    return adventureDetail
  } catch (error) {
    return null
  }
}

//Implementation of DOM manipulation to add adventure details to DOM
function addAdventureDetailsToDOM(adventure) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the details of the adventure to the HTML DOM
  const { name, subtitle, content, images } = adventure
  document.getElementById("adventure-name").textContent = name
  document.getElementById("adventure-subtitle").textContent = subtitle
  const photoGallery = document.getElementById("photo-gallery")
  images.forEach((image, index) => {
    const img = document.createElement("img")
    img.src = image
    img.alt = `img_${index + 1}`
    img.classList.add("activity-card-image")
    photoGallery.appendChild(img)
  })
  document.getElementById("adventure-content").textContent = content
}

//Implementation of bootstrap gallery component
function addBootstrapPhotoGallery(images) {
  // TODO: MODULE_ADVENTURE_DETAILS
  // 1. Add the bootstrap carousel to show the Adventure images
  const photoGallery = document.getElementById("photo-gallery")
  photoGallery.textContent = ""
  const carousel = document.createElement("div")
  carousel.id = "carouselExampleIndicators"
  carousel.classList.add("carousel", "slide")
  
  const carouselIndicators = document.createElement("div")
  carouselIndicators.classList.add("carousel-indicators")

  const carouselInner = document.createElement("div")
  carouselInner.classList.add("carousel-inner")

  images.forEach((image, index) => {
    const indicator = document.createElement("button")
    indicator.type = "button"
    if(index === 0) {
      indicator.classList.add("active")
    } 
    indicator.setAttribute("data-bs-target", "#carouselExampleIndicators");
    indicator.setAttribute("data-bs-slide-to", index);
    indicator.setAttribute("aria-current", true);
    indicator.setAttribute("aria-label", `Slide ${index + 1}`);

    carouselIndicators.appendChild(indicator)

    const carouselItem = document.createElement("div")
    carouselItem.classList.add("carousel-item")
    if(index === 0) {
      carouselItem.classList.add("active")
    }

    const img = document.createElement("img")
    img.src = image
    img.alt = `img_${index + 1}`
    img.classList.add("activity-card-image", "d-block", "w-100")

    carouselItem.appendChild(img)
    
    carouselInner.appendChild(carouselItem)
  })

  const prevBtn = document.createElement("button")
  prevBtn.type = "button"
  prevBtn.classList.add("carousel-control-prev")
  prevBtn.setAttribute("data-bs-target", "#carouselExampleIndicators");
  prevBtn.setAttribute("data-bs-slide", "prev");
  
  const prevBtnSpan1 = document.createElement("span")
  prevBtnSpan1.ariaHidden = "true"
  prevBtnSpan1.classList.add("carousel-control-prev-icon")

  const prevBtnSpan2 = document.createElement("span")
  prevBtnSpan2.classList.add("visually-hidden")
  prevBtnSpan2.textContent = "Previous"

  prevBtn.append(prevBtnSpan1, prevBtnSpan2)

  const nextBtn = document.createElement("button")
  nextBtn.type = "button"
  nextBtn.classList.add("carousel-control-next")
  nextBtn.setAttribute("data-bs-target", "#carouselExampleIndicators");
  nextBtn.setAttribute("data-bs-slide", "next");
  
  const nextBtnSpan1 = document.createElement("span")
  nextBtnSpan1.ariaHidden = "true"
  nextBtnSpan1.classList.add("carousel-control-next-icon")

  const nextBtnSpan2 = document.createElement("span")
  nextBtnSpan2.classList.add("visually-hidden")
  nextBtnSpan2.textContent = "Next"

  nextBtn.append(nextBtnSpan1, nextBtnSpan2)

  carousel.append(carouselIndicators, carouselInner, prevBtn, nextBtn)

  photoGallery.append(carousel)
}

//Implementation of conditional rendering of DOM based on availability
function conditionalRenderingOfReservationPanel(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If the adventure is already reserved, display the sold-out message.
  if(!!adventure.available) {
    document.getElementById("reservation-panel-available").style.display = "block"
    document.getElementById("reservation-panel-sold-out").style.display = "none"
    document.getElementById("reservation-person-cost").textContent = adventure.costPerHead
  } else {
    document.getElementById("reservation-panel-available").style.display = "none"
    document.getElementById("reservation-panel-sold-out").style.display = "block"
    document.getElementById("reservation-person-cost").textContent = adventure.costPerHead
  }
}

//Implementation of reservation cost calculation based on persons
function calculateReservationCostAndUpdateDOM(adventure, persons) {
  // TODO: MODULE_RESERVATIONS
  // 1. Calculate the cost based on number of persons and update the reservation-cost field
  const reservationCost = adventure.costPerHead * persons
  document.getElementById("reservation-cost").textContent = reservationCost
}

//Implementation of reservation form submission
async function captureFormSubmit(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. Capture the query details and make a POST API call using fetch() to make the reservation
  // 2. If the reservation is successful, show an alert with "Success!" and refresh the page. If the reservation fails, just show an alert with "Failed!".
  const form = document.getElementById("myForm")
  form?.addEventListener("submit", async (event) => {
    event.preventDefault(); // stop full page reload
    
    const formData = new FormData(event.target);
    const data = Object.fromEntries(formData.entries()); 
    data.adventure = adventure.id; 

    try {
      const response = await fetch("/reservations/new", {
        method: "POST",
        body: JSON.stringify(data),
        headers: {
          "Content-Type": "application/json"
        }
      });
  
      const result = await response.json();
      if (result.success) {
        alert("Success!");
        location.reload();
      } else {
        alert("Failed!");
      }
    } catch (e) {
      alert("Failed!");
    }
  })
}

//Implementation of success banner after reservation
function showBannerIfAlreadyReserved(adventure) {
  // TODO: MODULE_RESERVATIONS
  // 1. If user has already reserved this adventure, show the reserved-banner, else don't
  if(adventure.reserved) {
    document.getElementById("reserved-banner").style.display = "block"
  } else {
    document.getElementById("reserved-banner").style.display = "none"
  }
}

export {
  getAdventureIdFromURL,
  fetchAdventureDetails,
  addAdventureDetailsToDOM,
  addBootstrapPhotoGallery,
  conditionalRenderingOfReservationPanel,
  captureFormSubmit,
  calculateReservationCostAndUpdateDOM,
  showBannerIfAlreadyReserved,
};
