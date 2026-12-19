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

    makeTaskElement(JSON.parse(localStorage.getItem("task")));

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
            makeTaskElement([currentTask]);
        }
    });
}

function makeTaskElement(taskArray) {
    if (!taskArray) {
        return null;
    }
    taskArray.forEach((taskObject) => {
        // create elements of card

        let card = document.createElement("li");
        let cbContainer = document.createElement("div");
        let cbInput = document.createElement("input");
        let span = document.createElement("span");
        let pItem = document.createElement("p");
        let clearBtn = document.createElement("button");
        let img = document.createElement("img");

        // set classes

        card.classList.add("card");
        cbContainer.classList.add("cb-container");
        cbInput.classList.add("cb-input");
        span.classList.add("check");
        pItem.classList.add("item");
        clearBtn.classList.add("clear");

        // set attributes

        card.setAttribute("draggable", true);
        cbInput.setAttribute("type", "checkbox");
        clearBtn.setAttribute("type", "button");
        clearBtn.setAttribute("aria-label", "Delete task");
        img.setAttribute("src", "./assets/images/icon-cross.svg");
        img.setAttribute("alt", "Delete");

        pItem.textContent = taskObject.item;

        // set childes

        clearBtn.appendChild(img);
        cbContainer.appendChild(cbInput);
        cbContainer.appendChild(span);
        card.appendChild(cbContainer);
        card.appendChild(pItem);
        card.appendChild(clearBtn);
        document.querySelector(".todos").appendChild(card);
    });
}

//#endregion

//#region events

document.addEventListener("DOMContentLoaded", main);

//#endregion
