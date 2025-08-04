const inputBox = document.getElementById("input-box");
const listContainer = document.getElementById("list-container");

function AddTask(){
    if (inputBox.value === ""){
        alert("pesan tidak boleh kosong!");
    } 
    else {
        let li = document.createElement("li");
        li.innerHTML = inputBox.value;
        listContainer.appendChild(li);
        let span = document.createElement("span");
        span.className = "btn-delete";
        span.innerHTML = "\u00d7";
        li.appendChild(span);
        let edit = document.createElement("span");
        edit.className = "btn-edit";
        edit.innerHTML = "\u270F";
        li.appendChild(edit);
    }
    inputBox.value = "";
    saveData()
}

listContainer.addEventListener("click", function(e){
    if (e.target.tagName === "LI") {
        e.target.classList.toggle("checked");
         saveData()
    } else if (e.target.classList.contains ("btn-delete")){
        e.target.parentElement.remove();
         saveData()
    } else if (e.target.classList.contains("btn-edit")){
       const li = e.target.parentElement;
       const OldText = li.firstChild.textContent.trim();

       const NewTask = prompt("Edit Task: ",OldText);
       if (NewTask !== null && NewTask !== "") {
        li.firstChild.textContent = NewTask;
       }
       saveData();
    }
},
    false)

// membuat penyimpanan localstorage
function saveData(){
    localStorage.setItem("data", listContainer.innerHTML);
}
function showTask(){
    listContainer.innerHTML = localStorage.getItem("data")
}
showTask();
