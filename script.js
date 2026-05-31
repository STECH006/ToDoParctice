document.addEventListener("DOMContentLoaded", function () {
  const taskInputElem = document.getElementById("taskInput");
  const addBtnElem = document.getElementById("addBtn");
  const taskListElem = document.getElementById("taskList");
  const searchInputElem = document.getElementById("searchInput");
  const searchBtnElem = document.getElementById("searchBtn");

  let todoArray = JSON.parse(localStorage.getItem("todos")) || [];

  todoArray.forEach((item) => renderTask(item));

  addBtnElem.addEventListener("click", function () {
    let taskText = taskInputElem.value.trim();

    if (taskText === "") {
      alert("Please enter a task");
      return;
    }

    todoArray.push(taskText);
    localStorage.setItem("todos", JSON.stringify(todoArray));

    renderTask(taskText);

    taskInputElem.value = "";
  });

  function renderTask(taskText) {
    const li = document.createElement("li");

    li.innerHTML = `
      <span>${taskText}</span>
      <button class="delete-btn">Delete</button>
    `;

    li.addEventListener("click", function () {
      li.classList.toggle("completed");
    });

    li.querySelector(".delete-btn").addEventListener("click", function (e) {
      e.stopPropagation();

      todoArray = todoArray.filter((item) => item !== taskText);
      localStorage.setItem("todos", JSON.stringify(todoArray));

      li.remove();
    });

    taskListElem.appendChild(li);
  }

  function searchTask() {
    const searchValue = searchInputElem.value.toLowerCase();
    const tasks = document.querySelectorAll("#taskList li");

    tasks.forEach(function (task) {
      const text = task.querySelector("span").innerText.toLowerCase();

      if (text.includes(searchValue)) {
        task.style.display = "flex";
      } else {
        task.style.display = "none";
      }
    });
  }

  searchBtnElem.addEventListener("click", searchTask);
  searchInputElem.addEventListener("input", searchTask);
});
