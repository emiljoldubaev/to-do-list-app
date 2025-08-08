const inputEl = document.getElementById("input-btn")
const addBtn = document.getElementById("add-btn")
const taskList = document.getElementById("task-ul")

addBtn.addEventListener("click", createTaskElement)
function createTaskElement() {
  if(inputEl.value === ""){
    alert("Pls, enter ur task")
  }else {
    let li = document.createElement("li")
    li.textContent = inputEl.value
    let span = document.createElement("span")
    span.textContent = "\u274C"
    li.appendChild(span)
    taskList.appendChild(li)
      inputEl.value = ""
      saveData();
    };
  }
  taskList.addEventListener("click", function(e){
    if(e.target.tagName ==="LI"){
      e.target.classList.toggle("completed");
      saveData();
    }else if(e.target.tagName === "SPAN") {
      e.target.parentElement.remove();
      saveData();
    }
  }, false);
 
  // is this issue 

function saveData(){
localStorage.setItem("data", taskList.innerHTML);
}
function showData(){
  taskList.innerHTML = localStorage.getItem("data");
}
showData();