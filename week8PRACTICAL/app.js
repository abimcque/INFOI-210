
function getTicket() {
    let age = document.getElementById("age").value;
    let ticketPrice = 0;
    let show = "";
    let name = document.getElementById("name").value;

    if (name == "") {
        alert("Please enter your name and age!");
        return;
    };


    if (age <= 3) {
        show = `${name}, your ticket is free!`;
        ticketPrice = 0;
    } else if (age >= 4 && age < 12) {
        ticketPrice = 10;
        show = `${name}, your ticket is $10!`;
    } else if (age >= 13 && age < 65) {
        ticketPrice = 20;
        show = `${name}, your ticket is $20!`;
    } else {
        ticketPrice = 12;
        show = `${name}, your ticket is $12!`;
    }
    let place = document.getElementById("show");
    place.innerHTML = `<p>${show}</p>`;

}




