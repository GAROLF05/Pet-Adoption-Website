// Function to show date
updateTime();
setInterval(updateTime,1000);
function updateTime(){
    let showTime = document.getElementById("showTime");
    let date = new Date();
    let currentDate = date.toDateString();
    let hours = date.getHours();
    let minutes = date.getMinutes();
    let seconds = date.getSeconds();

    hours = hours >= 10 ? hours: "0" + hours;
    minutes = minutes >= 10? minutes: "0" + minutes;
    seconds = seconds >= 10? seconds: "0" + seconds;

    let currentTime = hours + ":" + minutes + ":" + seconds;
    showTime.innerHTML = currentDate + "<br>" + currentTime;
}


// Validates dog and cat forms
function validateAnimalForms(){
    let form = document.forms["AnimalForm"];
    let breed = form["breed"];
    let ageRange = form["ageRange"];
    let gender = form["gender"];

    if(breed.value.trim() === "invalid"){
        alert('Breed of animal is required!');
        breed.focus();
        return false;
    }
    else if(ageRange.value.trim() === "invalid"){
        alert('Preferred age of animal is required! ');
        ageRange.focus();
        return false;
    }
    else if (gender.value.trim() === "invalid"){
        alert('Preferred gender of animal is required!');
        gender.focus();
        return false;
    }
    return true;
}

// Validate pet giveaway form
function validatePetGiveawayForm() {
    
    let form = document.forms["petGiveawayForm"];
    let petType = form["petType"];
    let breed = form["breed"];
    let age = form["age"];
    let gender = form["gender"];
    let getAlongWithDogs = form["alongDog"];
    let getAlongWithCats = form["alongCat"];
    let getAlongWithSmallChildren = form["alongChild"];
    let bragAboutPet = form["bragAnimal"];
    let ownerName = form["nameOwner"];
    let ownerEmail = form["emailOwner"];
    let validEmail = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Validate pet type
    if (petType.value === "invalid" || petType.value === "") {
        alert('Please select if it is a cat or dog');
        petType.focus();
        return false;
    }

    // Validate breed
    if (breed.value.trim() === "") {
        alert('Please enter the breed of your pet');
        breed.focus();
        return false;
    }

    // Validate age
    if (age.value.trim() === "") {
        alert('Please enter the age of your pet');
        age.focus();
        return false;
    }

    if(isNaN(parseInt(age.value))){
        alert('Please enter a valid age for your pet');
        age.focus();
        return false;
    }

    // Validate gender
    if (gender.value === "invalid" || gender.value === "") {
        alert('Please select the gender of your pet');
        gender.focus();
        return false;
    }

    // Validate radio buttons for dog compatibility
    let dogSelected = false;
    
    for (let i = 0; i < getAlongWithDogs.length; i++) {
        if (getAlongWithDogs[i].checked) {
            dogSelected = true;
            break;
        }
    }
    if (!dogSelected) {
        alert('Please indicate if your pet gets along with dogs');
        getAlongWithDogs[0].focus();
        return false;
    }

    // Validate radio buttons for cat compatibility
    let catSelected = false;
    for (let i = 0; i < getAlongWithCats.length; i++) {
        if (getAlongWithCats[i].checked) {
            catSelected = true;
            break;
        }
    }
    if (!catSelected) {
        alert('Please indicate if your pet gets along with cats');
        getAlongWithCats[0].focus();
        return false;
    }

    // Validate radio buttons for children compatibility
    let childrenSelected = false;
    for (let i = 0; i < getAlongWithSmallChildren.length; i++) {
        if (getAlongWithSmallChildren[i].checked) {
            childrenSelected = true;
            break;
        }
    }
    if (!childrenSelected) {
        alert('Please indicate if your pet gets along with small children');
        getAlongWithSmallChildren[0].focus();
        return false;
    }

    // Validate pet bragging
    if (bragAboutPet.value.trim() === "") {
        alert('Please tell us something about your pet');
        bragAboutPet.focus();
        return false;
    }

    // Validate owner name
    if (ownerName.value.trim() === "") {
        alert('Please enter your name');
        ownerName.focus();
        return false;
    }

    // Validate owner email
    if (ownerEmail.value.trim() === "") {
        alert('Please enter your email');
        ownerEmail.focus();
        return false;
    }

    // Validate email format
    if (!validEmail.test(ownerEmail.value)) {
        alert('Please enter a valid email address');
        ownerEmail.focus();
        return false;
    }

    return true;
}

// Validates account creation
function validateCreateAccountForm(){
    const userForm = document.forms["AccountForm"];
    let username = userForm["username"];
    let password = userForm["password"];
    let regexAlphaNum = /^[A-Za-z0-9]+$/;
    let regexPassword = /^(?=.*[A-Za-z])(?=.*\d).+$/;

    if(username.value.trim() === ""){
        alert('Please enter a username');
        username.focus();
        return false;
    }

    if(!regexAlphaNum.test(username.value)){
        alert('Username must be composed of letters and digits only! ');
        username.focus();
        return false;
    }

    if(password.value.trim() === ""){
        alert('Must enter a password');
        password.focus();
        return false;
    }

    if(!regexAlphaNum.test(password.value)){
        alert('Password must be composed of letters and digits only! ');
        password.focus();
        return false;
    }

    if(password.value.length < 4){
        alert('Password must be 4 characters or longer');
        password.focus();
        return false;
    }

    if(!regexPassword.test(password.value)){
        alert('Password must be composed of at least one letter and one digit');
        password.focus();
        return false;
    }
    
    return true;
}



document.addEventListener("DOMContentLoaded", () => {
    const params = new URLSearchParams(window.location.search);
    const success = params.get("success");

    const msgBox = document.getElementById("accountMsg");
    
    if (success === "1") {
        msgBox.innerHTML = "<p style='color: green;'>Account created successfully!</p>";
    } 
    else if (success === "0") {
        msgBox.innerHTML = "<p style='color: red;'>Account could not be created. Username may already exist.</p>";
    }
    else if (success === "2"){
        msgBox.innerHTML = "<p style='color: red;'>Account could not be accessed. Account may not exist.</p>";
    }
    else if (success === "3"){
        msgBox.innerHTML = "<p style='color: red;'> Successfully logged out.</p>";
    }


    // Remove the query string from the URL without reloading the page
    if (success !== null) {
        const cleanUrl = window.location.origin + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
    }
  });



// Validates login form
function validateLoginForm() {
    const loginForm = document.forms["LoginForm"];
    let username = loginForm["username"];
    let password = loginForm["password"];

    if(username.value.trim() === ""){
        alert('Please enter your username');
        username.focus();
        return false;
    }

    if(password.value.trim() === ""){
        alert('Please enter your password');
        password.focus();
        return false;
    }
    
    return true;
}






