const objects = document.querySelectorAll('.object');

objects.forEach((el, index) => {
    const randomDelay = Math.random() * 4000;
    setTimeout(() => {
        el.style.backgroundImage = `url("Sparkle.svg?v=${index}")`;
    }, randomDelay);
});