let val = document.getElementById("task_bar").value;
let total_num = 0;
let tasks_done= 0;

document.getElementById("task_input").addEventListener("keypress", function(event) {
    if (event.key === "Enter") {
        add();
    }
});

function add() {
    const input = document.getElementById("task_input");
    const task_bar = document.getElementById("progress_bar");
    const text = input.value.trim();

    if (!text) {
        return;
    }

    total_num++;
    document.getElementById("task_num").textContent = total_num;
    task_bar.max = total_num;
    task_bar.value = tasks_done;
    const tasksContainer = document.getElementById("tasks_container");
    const item = document.createElement("div");
    const checkbox = document.createElement("input");
    const label = document.createElement("label");

    checkbox.addEventListener("change", function() {
        if (this.checked) {
            tasks_done++;
        }
        if (!this.checked) {
            tasks_done--;
        }
        task_bar.value = tasks_done;
        document.getElementById("task_bar").textContent = `${Math.round((tasks_done / total_num) * 100)}%`;
    });
    checkbox.type = "checkbox";
    checkbox.id = `task_${total_num}`;
    checkbox.name = `task_${total_num}`;

    label.setAttribute("for", checkbox.id);
    label.textContent = ` ${text}`;

    item.appendChild(checkbox);
    item.appendChild(label);
    tasksContainer.appendChild(item);

    input.value = "";
    document.getElementById("task_bar").textContent = `${Math.round((tasks_done / total_num) * 100)}%`;
}