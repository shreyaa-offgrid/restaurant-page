import {homepageLoad,} from "./home-tab.js"
import {aboutpageLoad,} from "./about-tab.js"
homepageLoad();
const homeBtn = document.querySelector("button.home");
const menuBtn = document.querySelector("button.menu");
const aboutBtn = document.querySelector("button.about");

aboutBtn.addEventListener("click", aboutpageLoad);
homeBtn.addEventListener("click", homepageLoad);