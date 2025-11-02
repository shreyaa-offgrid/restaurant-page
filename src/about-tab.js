import "./about-style.css";

export function aboutpageLoad() {

    const contentDiv = document.querySelector("#content");
    contentDiv.textContent = ""; // clear previous tab content
    contentDiv.classList.add("aboutContent");

    const h1 = document.createElement("h1");
    h1.textContent = "About Milliways";
    h1.classList.add("aboutH1");

    const p1 = document.createElement("p");
    p1.innerHTML = `
        Welcome to <strong>Milliways</strong>, the legendary Restaurant at the End of the Universe —
        where time stops, stars fade, and dinner is always served precisely when it means to be.
        Established eons before the Big Bang (and several minutes after), Milliways is a haven for
        travelers seeking fine dining, cosmic conversation, and the best view of universal entropy
        money can 
        buy.
    `;
    p1.classList.add("aboutP");

    const p2 = document.createElement("p");
    p2.innerHTML = `
        Our chefs work tirelessly — sometimes literally outside of time — to create dishes that
        redefine what it means to <em>eat well</em>. From nebula soufflés to chronologically confused
        cocktails, every bite is a reminder that the universe may end, but good taste is eternal.
    `;
    p2.classList.add("aboutP");

    const h2Hours = document.createElement("h2");
    h2Hours.textContent = "Hours";
    h2Hours.classList.add("aboutH2");
    
    const pHours = document.createElement("p");
    pHours.textContent = "Whenever existence permits. (We recommend booking at least one timeline in advance.)";
    pHours.classList.add("aboutP");

    const h2Location = document.createElement("h2");
    h2Location.textContent = "Location";
    h2Location.classList.add("aboutH2");

    const pLocation = document.createElement("p");
    pLocation.textContent = `
        Perched at the temporal cliff just beyond the Horsehead Nebula. Take Exit 42 from the Galactic
        Bypass — follow the gravitational signage to the End of Everything. Complimentary wormhole
        parking available.
    `;
    pLocation.classList.add("aboutP");

    contentDiv.append(
        h1,
        p1,
        p2,
        h2Hours,
        pHours,
        h2Location,
        pLocation
    );
}
