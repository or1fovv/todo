const themeToggle = document.getElementById("theme-toggle");
const addBtn = document.getElementById("add-btn");
const noteInput = document.getElementById("note-input");
const todoList = document.getElementById("todo-list");


themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  if (document.body.classList.contains("dark")) {
    themeToggle.textContent = "☀️";
  } else {
    themeToggle.textContent = "🌙";
  }
});


addBtn.addEventListener("click", () => {
  const noteText = noteInput.value.trim();

  if (noteText !== "") {
   
    const li = document.createElement("li");

    li.innerHTML = `
      <input type="checkbox">
      <span>${noteText}</span>
    `;

    todoList.appendChild(li);

    
    noteInput.value = "";
  } else {
    alert("Iltimos, matn kiriting!");
  }
});

todoList.addEventListener("change", (e) => {
  if (e.target.tagName === "INPUT" && e.target.type === "checkbox") {
    const span = e.target.nextElementSibling;
    if (e.target.checked) {
      span.classList.add("checked");
    } else {
      span.classList.remove("checked");
    }
  }
});
