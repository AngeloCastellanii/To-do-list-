const form = document.querySelector("#taskForm");
const input = document.querySelector("#taskInput");
const list = document.querySelector("#taskList");

form.addEventListener("submit", (event) => {
    event.preventDefault();
    const title = input.value.trim();
    if (!title) return;

    const item = document.createElement("li");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    const text = document.createElement("span");
    text.textContent = title;

    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "Borrar";

    checkbox.addEventListener("change", () => {
        item.classList.toggle("completed", checkbox.checked);
    });

    remove.addEventListener("click", () => {
        item.remove();
    });

    item.append(checkbox, text, remove);
    list.appendChild(item);

    input.value = "";
    input.focus();
});
