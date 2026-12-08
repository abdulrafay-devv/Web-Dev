var input = document.getElementById("input");
var button = document.getElementById("btn");
var list = document.getElementById("list");

button.addEventListener("click", addtodo);

function addtodo() {

    var task = input.value.trim();

    var li = document.createElement("li");

    li.innerHTML = task;

    list.appendChild(li);

    input.value = "";
}
