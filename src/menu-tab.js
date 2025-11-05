import "./menu-style.css"

function createMenuSection(sectionName) {
    const sec = document.createElement('section');
    sec.classList.add("menu-section");
    const h3 = document.createElement("h3");
    h3.textContent = sectionName;
    sec.appendChild(h3);
    return sec;
}
function addMenuItems(section, item1, item2, item3) {
    const ul = document.createElement("ul");
    const li1 = document.createElement("li");
    const li2 = document.createElement("li");
    const li3 = document.createElement("li");
    li1.innerHTML = item1;
    li2.innerHTML = item2;
    li3.innerHTML = item3;
    ul.append(li1, li2, li3);
    section.appendChild(ul);
}
export function menupageLoad() {
    const contentDiv = document.querySelector("#content");
    contentDiv.textContent = "";

    const menu = document.createElement("div");
    menu.classList.add("menu-container");

    const h1 = document.createElement("h1");
    h1.textContent = "Menu";

    const starters = createMenuSection("Starters");
    const mainCourses = createMenuSection("Main Courses")
    const desserts = createMenuSection("Desserts");
    const beverages = createMenuSection("Beverages");

    addMenuItems(starters,
        `<strong>Nebula Nibbles</strong> — miniature clouds of 
        seasoned stardust that melt into subtlesweetness.`,
        `<strong>Quantum Quiche</strong> — simultaneously warm 
        and cool until you take the first bite.`,
        `<strong>Big Bang Bisque</strong> — an explosive blend 
        of cosmic spices and primordial broth.`
    )
    addMenuItems(
        mainCourses,
        `<strong>Time-Seared Steak</strong> — aged in a temporal 
    loop for infinite tender perfection.`,

        `<strong>Intergalactic Pasta</strong> — spiral noodles 
    sourced from the Whirlpool Galaxy, tossed in dark-matter sauce.`,

        `<strong>Event Horizon Hotpot</strong> — rich, hearty, and 
    dangerously comforting. Do not lean too close.`
    );
    addMenuItems(
        desserts,
        `<strong>Pan-Galactic Pie</strong> — flaky, jam-filled, 
    and mildly prophetic.`,

        `<strong>Entropy Éclair</strong> — grows more delicious 
    as it approaches thermal equilibrium.`,

        `<strong>Stellar Soufflé</strong> — rises beautifully 
    in zero gravity.`
    );
    addMenuItems(
        beverages,
        `<strong>Chrono-Chai</strong> — drink it now, taste it 
    ten minutes ago.`,

        `<strong>Galactic Grape Elixir</strong> — harvested from 
    vines orbiting binary stars.`,

        `<strong>Sparkling Vacuum Water</strong> — purified 
    absolutely beyond molecular existence.`
    );

    menu.append(starters,mainCourses,desserts,beverages);
    contentDiv.append(h1,menu);
}
