// Greeting functionality

let button = document.getElementById("greetBtn");

button.addEventListener("click", function(){

    let name = document.getElementById("nameInput").value;

    if(name !== ""){

        document.getElementById("greeting").innerText =
        "Hello, " + name;

    }

});


// Color changing functionality

let boxes = document.querySelectorAll(".box");


boxes.forEach(function(box){

    box.addEventListener("click", function(){

        let color = box.innerText;

        box.style.backgroundColor = color;

    });

});