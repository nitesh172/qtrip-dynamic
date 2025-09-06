import config from "../conf/index.js";

//Implementation of fetch call to fetch all reservations
async function fetchReservations() {
  // TODO: MODULE_RESERVATIONS
  // 1. Fetch Reservations by invoking the REST API and return them
  try {
    const response = await fetch(`${config.backendEndpoint}/reservations`)

    const reservations = await response.json()
    
    return reservations

  } catch (error) {
    return null
  }
}

//Function to add reservations to the table. Also; in case of no reservations, display the no-reservation-banner, else hide it.
function addReservationToTable(reservations) {
  // TODO: MODULE_RESERVATIONS
  // 1. Add the Reservations to the HTML DOM so that they show up in the table
  const reservationsTable = document.getElementById("reservation-table")

  reservations.forEach(reservation => {
    const tableRow = document.createElement("tr")
    
    const id = document.createElement("td")
    id.scope = "col"
    id.textContent = reservation.id
    
    const name = document.createElement("td")
    name.scope = "col"
    name.textContent = reservation.name
    
    const adventureName = document.createElement("td")
    adventureName.scope = "col"
    adventureName.textContent = reservation.adventureName
    
    const person = document.createElement("td")
    person.scope = "col"
    person.textContent = reservation.person
    
    const date = document.createElement("td")
    date.scope = "col"
    const rawDate = new Date(reservation.date)
    date.textContent = `${rawDate.getDate()}/${rawDate.getMonth() + 1}/${rawDate.getFullYear()}`
    
    const price = document.createElement("td")
    price.scope = "col"
    price.textContent = reservation.price
    
    const time = document.createElement("td")
    time.scope = "col"
    const rawTime = new Date(reservation.time)
    let hours = rawTime.getHours()
    const ampm = hours >= 12 ? "pm" : "am";
    hours = hours % 12 || 12;
    time.textContent = `${rawTime.getDate()} ${rawTime.toLocaleString("en-GB", {month: "long"})} ${rawTime.getFullYear()}, ${hours}:${rawTime.getMinutes()}:${rawTime.getSeconds()} ${ampm}`
    
    const action = document.createElement("td")
    action.scope = "col"
    action.id = reservation.id
    
    const a = document.createElement("a")
    a.href = `../detail/?adventure=${reservation.adventure}`

    const actionBtn = document.createElement("button")
    actionBtn.classList.add("reservation-visit-button")
    actionBtn.textContent = "Visit Adventure"

    a.append(actionBtn)
    
    action.append(a)
    
    tableRow.append(id, name, adventureName, person, date, price, time, action)
    
    reservationsTable.append(tableRow)
  });
  
  //Conditionally render the no-reservation-banner and reservation-table-parent

  if(!!reservations.length) {
    document.getElementById("reservation-table-parent").style.display = "block"
    document.getElementById("no-reservation-banner").style.display = "none"
  } else {
    document.getElementById("reservation-table-parent").style.display = "none"
    document.getElementById("no-reservation-banner").style.display = "block"
  }

  /*
    Iterating over reservations, adding it to table (into div with class "reservation-table") and link it correctly to respective adventure
    The last column of the table should have a "Visit Adventure" button with id=<reservation-id>, class=reservation-visit-button and should link to respective adventure page

    Note:
    1. The date of adventure booking should appear in the format D/MM/YYYY (en-IN format) Example:  4/11/2020 denotes 4th November, 2020
    2. The booking time should appear in a format like 4 November 2020, 9:32:31 pm
  */
 

}

export { fetchReservations, addReservationToTable };
