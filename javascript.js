const inputBox = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const todoList = document.querySelector("#todoList");
const taskCount = document.querySelector("#taskCount");
const clearAll = document.querySelector("#clearAll");

// Function to add a task
addBtn.onclick = () => {
    let userData = inputBox.value;
    if (userData.trim() !== "") {
        let liTag = `<li>${userData} <button class="delete-btn" onclick="deleteTask(this)">Delete</button></li>`;
        todoList.insertAdjacentHTML("beforeend", liTag);
        inputBox.value = ""; // Clear input after adding
        updateCount();
    } else {
        alert("Please enter a task!");
    }
};

// Function to delete a specific task
function deleteTask(element) {
    element.parentElement.remove();
    updateCount();
}

// Function to clear everything
clearAll.onclick = () => {
    todoList.innerHTML = "";
    updateCount();
};

// Function to update the pending task number
function updateCount() {
    const listLength = todoList.querySelectorAll("li").length;
    taskCount.textContent = listLength;
}