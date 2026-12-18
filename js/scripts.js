//#region variables

const themeSwitcher = document.getElementById("theme-switcher");
const bodyTag = document.querySelector("body");
//#endregion

//#region functions

function main() {
    themeSwitcher.addEventListener("click", () => {
        bodyTag.classList.toggle("light");
    });
}

//#endregion

//#region events

document.addEventListener("DOMContentLoaded", main);

//#endregion
