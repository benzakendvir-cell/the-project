
let פיל="https://www.gilihaskin.com/%D7%94%D7%A4%D7%99%D7%9C-%D7%AA%D7%99%D7%90%D7%95%D7%A8-%D7%92%D7%95%D7%A4%D7%95-%D7%90%D7%95%D7%A8%D7%97-%D7%97%D7%99%D7%99%D7%95-%D7%91%D7%98%D7%91%D7%A2-%D7%95%D7%A9%D7%99%D7%9E%D7%95%D7%A9%D7%95/"
let בבון="https://www.hamichlol.org.il/%D7%91%D7%91%D7%95%D7%9F"
let אריה="https://www.jerusalemzoo.org.il/animals/lion"
function openLink() {
    let animal = document.getElementById("animal").value;
    switch(animal) {
        case "פיל":
            window.open(פיל, "_blank");
            break;
        case "בבון":
            window.open(בבון, "_blank");
            break;
        case "אריה":
            window.open(אריה, "_blank");
            break;
    }
}
function changeColor() {
    let rndRED = Math.floor(Math.random() * 255);
    let rndGREEN = Math.floor(Math.random() * 255);
    let rndBLUE = Math.floor(Math.random() * 255);

    document.getElementById("duckBody").style.background =
        `rgb(${rndRED}, ${rndGREEN}, ${rndBLUE})`;

    document.getElementById("duckHead").style.background =
        `rgb(${rndRED}, ${rndGREEN}, ${rndBLUE})`;
}
function choice() {
    let animal = document.getElementById("animal").value;
    document.getElementById("lblChoice").innerText =
    "בחרתם "+ animal + " לחצו על הכפתור לפתיחת החיה";
    document.body.className = "";
    switch(animal) {

        case "פיל":
            document.body.classList.add("elephantBR");
            break;

        case "בבון":
            document.body.classList.add("baboonBR");
            break;

        case "אריה":
            document.body.classList.add("lionBR");
            break;
    }
    document.getElementById("animalButton").style.display = "block";
}
function time() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');
   document.getElementById('clock').textContent = `${hours}:${minutes}:${seconds}`;
}
setInterval(time, 1);

function checkforum() {
    var username = document.getElementById("user").value.trim();
    var mail = document.getElementById("mail").value.trim();
    var phone = document.getElementById("phone").value.trim();
    var gender = document.querySelector('input[name="gender"]:checked');
    var city = document.getElementById("city").value;
    if (
        username.length > 3 &&
        mail.includes("@") &&
        mail.includes(".com") &&
        phone.length === 7 &&
        /^[0-9]{7}$/.test(phone) &&
        gender !== null &&
        city !== "choice"
    ) {
        alert("הפרטים שהוזנו תקינים");
    } else {
        alert("אחד או יותר מהפרטים שהוזנו אינם תקינים");
    }
}
function resetform() {
    document.querySelector("form").reset();
}
function choicecity() {
    let city = document.getElementById("city").value;
    document.body.className = "";
    switch(city) {
        case "ירושלים":
            document.body.classList.add("jerusalemBR");
            break;
        case "תל אביב":
            document.body.classList.add("telavivBR");
            break;
        case "מודיעין":
            document.body.classList.add("modiinBR");
            break;
    }
}
let loginButton = "sign in.html"
function login() {
    window.open(loginButton, "_blank");
}
let logupButton = "sign up.html"
function logup() {
    window.open(logupButton, "_blank");
}