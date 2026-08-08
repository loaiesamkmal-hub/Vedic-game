const btn = document.getElementById("btn");
const success = document.getElementById("success");
const again = document.getElementById("again");

let attempts = 0;

function moveButton() {

    attempts++;

    const padding = 20;

    const maxX =
        window.innerWidth -
        btn.offsetWidth -
        padding;

    const maxY =
        window.innerHeight -
        btn.offsetHeight -
        padding;

    const x =
        Math.random() * (maxX - padding) +
        padding;

    const y =
        Math.random() * (maxY - padding) +
        padding;

    btn.style.left = `${x}px`;
    btn.style.top = `${y}px`;

    btn.style.transform = "scale(1.1)";

    setTimeout(() => {
        btn.style.transform = "scale(1)";
    }, 120);
}


// الكمبيوتر + الموبايل
btn.addEventListener("pointerenter", moveButton);


// لو حاول يلمسه على الموبايل
btn.addEventListener("touchstart", (event) => {

    event.preventDefault();

    if (attempts < 6) {
        moveButton();
    }

});


// بعد 6 محاولات نخليه قابل للضغط
btn.addEventListener("click", () => {

    if (attempts < 6) return;

    btn.style.display = "none";

    success.style.display = "flex";

});


// إعادة اللعب
again.addEventListener("click", () => {

    attempts = 0;

    success.style.display = "none";

    btn.style.display = "block";

    btn.style.left = "50%";
    btn.style.top = "65%";

    btn.style.transform = "translateX(-50%)";

});