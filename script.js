const objects = document.querySelectorAll('.object');
const website = document.querySelector("#website");
const glass = document.querySelector(".magnifying-glass");
const candies = document.querySelectorAll(".object");
const stage = document.querySelector(".stage");

objects.forEach((el, index) => {
    const randomDelay = Math.random() * 4000;
    setTimeout(() => {
        el.style.backgroundImage = `url("Sparkle.svg?v=${index}")`;
    }, randomDelay);
});

// 1. grab the glass from the page
//document.querySelector(".magnifying-glass")

// 2. remember where the glass is (x and y)
let x=0 ,y=0;

// 3. when a key is pressed...
document.onkeydown = function (event) {
    // a. ignore keys that aren't arrows
    if(!event.key.includes("Arrow")) return;

    // b. update: change x and y
    if(event.key === "ArrowUp") y -= 10;
    if(event.key === "ArrowDown") y += 10;
    if(event.key === "ArrowLeft") x -= 10;
    if(event.key === "ArrowRight") x += 10;

    // c. limit: don't let them leave the desk
    if(x < 0) x = 0;
    if(x > 600) x = 600;
    if(y < 0) y = 0;
    if(y > 300) y = 300;

    // d. move: put the glass at the new position
    glass.style.left = x -10 + "px";
    glass.style.top = y -10 + "px";


    // e. check: is the glass on the website object?
    stage.className = "stage";
    if (x===website.offsetLeft && y===website.offsetTop) {
        website.classList.add("big");
    }
    else {
        website.classList.remove("big");
    }
    if (x === website.offsetLeft && y === website.offsetTop) {
    website.classList.add("big");
    }

    for (const candy of candies) {
    if (x === candy.offsetLeft && y === candy.offsetTop) {
        candy.classList.add("big");
        stage.classList.add("open-" + candy.id);
    } else {
        candy.classList.remove("big");
    }
}
};

