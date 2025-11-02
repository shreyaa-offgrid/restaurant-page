const contentDiv = document.querySelector("#content");
function createTitle(){
    const titleDiv = document.createElement("div");
    titleDiv.classList.add("title");
    const logo = document.createElement("img");
    logo.src = "./images/milliways-sign.jpg"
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
export function homepageLoad(){
    contentDiv.appendChild(createTitle());
}

