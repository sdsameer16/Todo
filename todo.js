

function display(){
    let task = document.getElementById("in").value;
    console.log(task);
    
let title=document.createElement("h5");
title.innerText=`✔${task}`;
completed=document.createElement("button");
tasks.append(title);
}
