// Mushroom Spore Cursor Trail

let lastSporeTime = 0;

const reduceSporeMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
).matches;

document.addEventListener("mousemove", function(event) {

    if (reduceSporeMotion) {
        return;
    }

    const currentTime = Date.now();

    if (currentTime - lastSporeTime < 35) {
        return;
    }

    lastSporeTime = currentTime;

    const spore = document.createElement("span");

    spore.classList.add("spore");

    spore.setAttribute("aria-hidden", "true");

    const size = Math.random() * 5 + 3;

    spore.style.width = size + "px";
    spore.style.height = size + "px";

    spore.style.left = event.clientX + "px";
    spore.style.top = event.clientY + "px";

    const colours = [
        "#8ca480",
        "#a8b99a",
        "#c5cbb1",
        "#dbd6b3"
    ];

    const randomColour = Math.floor(
        Math.random() * colours.length
    );

    spore.style.backgroundColor = colours[randomColour];

    document.body.appendChild(spore);

    setTimeout(function() {
        spore.remove();
    }, 1500);

});