import logo_src from "./images/milliways-sign.jpg";
import "./styles.css";

const contentDiv = document.querySelector("#content");

function createTitle() {
    const titleDiv = document.createElement("div");
    contentDiv.textContent = "";
    titleDiv.classList.add("title");

    const logo = document.createElement("img");
    logo.src = logo_src;
    logo.alt = "Milliways sign";
    logo.classList.add("logo");

    const h1 = document.createElement("h1");
    h1.textContent = "Welcome to Milliways!";

    const h3 = document.createElement("h3");
    h3.textContent = "The Restaurant at the End of the Universe";

    titleDiv.appendChild(logo);
    titleDiv.appendChild(h1);
    titleDiv.appendChild(h3);

    return titleDiv;
}
function createIntro() {
    const introPara = document.createElement("p");
    introPara.classList.add("intro");
    introPara.innerHTML = `Fancy a meal served with a view of the end of time? Pull up a chair.
     At <strong>Milliways</strong> we specialise in 
     unforgettable evenings: spectacular sunsets(of 
        all possible timelines), impossibly polite 
        waitstaff, and cuisine that will make your 
        future self nostalgic.`;
    return introPara;
}
function createAbout(){
    const about = document.createElement("section");
    about.classList.add("about");

    const h2 = document.createElement("h2");
    h2.textContent = "Why dine here?";

    const ul = document.createElement("ul");
    ul.innerHTML="<li>An atmosphere that’s equal parts cosmic and cosy.</li><li>Locally sourced (well — locally across several dimensions).</li><li>Menu items with names you’ll laugh about for centuries.</li>";

    about.appendChild(h2);
    about.appendChild(ul);

    return about;

}
function createSpecials(){
    const specials = document.createElement("section");
    specials.classList.add("specials");

    const h2 = document.createElement("h2");
    h2.textContent = "Today's Specials";

    const ul = document.createElement("ul");
    ul.innerHTML="<li><strong>Sunset Soup</strong>: a warming broth that pairs beautifully with existential contemplation.</li><li><strong>Time-seared Steak</strong>: aged like a fine paradox; served with a side of temporal fries.</li><li><strong>Pan-Galactic Pie</strong>: flaky, jam-filled, and mildly prophetic.</li>";

    specials.appendChild(h2);
    specials.appendChild(ul);

    return specials;
}

function createVisit(){
    const visit = document.createElement("section");
    visit.classList.add("visit");

    const h2 = document.createElement("h2");
    h2.textContent = "Practicalities";

    const ul = document.createElement("ul");
    ul.innerHTML="<li>Hours: Open whenever the universe allows — reservations recommended for peak singularities.</li><li>Dress code: Smart casual — robes and spacesuits welcome. No black holes, please.</li><li>Reservations: <em>reservations@milliways.example</em> (or send a polite telepathic RSVP).</li>";

    visit.appendChild(h2);
    visit.appendChild(ul);

    return visit;
}
export function homepageLoad() {
    contentDiv.appendChild(createTitle());
    contentDiv.appendChild(createIntro());
    contentDiv.appendChild(createAbout());
    contentDiv.appendChild(createSpecials());
    contentDiv.appendChild(createVisit());
}

