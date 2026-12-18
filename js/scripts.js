//#region variables

const themeSwitcher = document.getElementById("theme-switcher");
const bodyTag = document.querySelector("body");
const addBtn = document.getElementById("add-btn");
const input = document.getElementById("addt");

//#endregion

//#region functions

function main() {
    // theme switcher button
    themeSwitcher.addEventListener("click", () => {
        bodyTag.classList.toggle("light");
    });

    // add task to local storage
    addBtn.addEventListener("click", () => {
        const item = input.value.trim();
        if (item) {
            input.value = "";
            const tasks =
                !localStorage.getItem("task") ?
                    []
                :   JSON.parse(localStorage.getItem("task"));
            const currentTask = {
                item: item,
                isCompletet: false,
            };
            tasks.push(currentTask);
            localStorage.setItem("task", JSON.stringify(tasks));
        }
    });
}

//#endregion

//#region events

document.addEventListener("DOMContentLoaded", main);

//#endregion
