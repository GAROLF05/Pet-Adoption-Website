// Import necessary modules
const express = require('express');
const session = require('express-session');
const fs = require('fs');
const path = require('path'); 

// Express and PORT
const app = express();
const PORT = 4000;

// Necessary Files to read and append to
const availablePetsFile = path.join(__dirname, "/txtFiles/availablePet.txt");
const loginFile = path.join(__dirname, "/txtFiles/login.txt");


app.use(express.static(path.join(__dirname, "../public")));
app.use(express.urlencoded({extended:false}));

app.use(
session({
    secret: 'hdjdka28391jkjadshsjak8493y21uhjkdas',
    resave: false,
    saveUninitialized: false,
})
)

// Home page
app.get('/', (req, res) => {
    loadPage("HTML/home.html", res, "Home | Nameer's Adoption Center");
});

// Find dog page
app.get('/find-dog', (req, res) => {
    loadPage("HTML/find_dog.html", res, "Find a Dog | Nameer's Adoption Center");
});

// Find cat page
app.get('/find-cat', (req, res) => {
    loadPage("HTML/find_cat.html", res, "Find a Cat | Nameer's Adoption Center");
});

// Dog care page
app.get('/dog-care', (req, res) => {
    loadPage("HTML/dog_care.html", res, "Dog Care | Nameer's Adoption Center");
});

// Process the find a dog/cat forms
app.post('/processPets', (req, res) =>{
    const petType = req.body.petType;
    const breed = req.body.breed;
    const ageRange = req.body.ageRange;
    const gender = req.body.gender;
    const alongDogs = req.body.alongDogs ? "Yes": "No";
    const alongCats = req.body.alongCats ? "Yes": "No";
    const alongChild = req.body.alongChild ? "Yes": "No";
    console.log(petType + " " + breed + " " + ageRange + " " + gender + " " + alongDogs + " " + alongCats + " " + alongChild);

    // Check if there are any matches in the file by going through each line and spliting them into their respective attributes
    try{
        const data = fs.readFileSync(availablePetsFile,"utf-8");
        const lines = data.trim().split("\n");
        const display = [];
        for(let i = 0; i<lines.length; i++){
            const line = lines[i];
            const [id, user, petTypeFile, breedFile, ageFile, genderFile, alongDogsFile, alongCatsFile, alongChildFile, brag, name, email] = line.split(":");
            if(petType.toLowerCase() !== petTypeFile.toLowerCase() && petType !== "dnm")
                continue;
            if(breed.toLowerCase() !== breedFile.toLowerCase() && breed !== "dnm")
                continue;
            if(!processAgeRange(ageRange, parseInt(ageFile)))
                continue;
            if(gender.toLowerCase() !== genderFile.toLowerCase() && gender !== "dnm")
                continue;
            if(alongDogs !== alongDogsFile)
                continue;
            if(alongCats !== alongCatsFile)
                continue;
            if(alongChild !== alongChildFile)
                continue;
            display.push({breedFile, ageFile, genderFile, alongDogsFile, alongCatsFile, alongChildFile, brag, name, email});
        }


        // Concatenate div's for every lines that matched
        let animalDisplay = ``;
        if(display.length === 0)
            animalDisplay = `<div id = "textContent"><h2> No match per your preferences has been found unfortunately </h2></div>`;
        else{
            for(let i = 0; i<display.length; i++){
                let pet = display[i];
                animalDisplay += `
    <div class = "petsAvailable">
                    <div class = "imgOfPets"> 
                        <button class = "interestedBtn"> Interested </button>              
                        <img alt = "Picture of Animal " src = "../image/nac_logo.png" >
                        John Doe    
                    </div>
                    <div class = "infoPets">
                        <span> Breed: </span> ${pet.breedFile} <br>
                        <span> Age: </span> ${pet.ageFile}<br>
                        <span> Gender: </span> ${pet.genderFile} <br>
                        <span> Gets along with other dogs: </span> ${pet.alongDogsFile} <br>
                        <span> Gets along with other cats: </span> ${pet.alongCatsFile} <br>
                        <span> Gets along with small children: </span> ${pet.alongChildFile} <br>
                        <span> Bragging: </span> <blockquote> "${pet.brag}" </blockquote> <br>
                        <span> Owner's Name: </span> ${pet.name} <br>
                        <span> Owner's Email: </span> ${pet.email}
                    </div>
    </div>`
            }
                        
        }
        
        // Load the page
        const base = path.join(__dirname, "../public");

        const header = fs.readFileSync(path.join(base, "Components/header.html"), "utf-8");
        let currContent = fs.readFileSync(path.join(base, "HTML/browse_pets.html"), "utf-8");
        const footer = fs.readFileSync(path.join(base, "Components/footer.html"), "utf-8");

        const logoutHTML = `<li><a href="/logout">Logout <span>></span></a></li>`;
        const isLoggedIn = res.req.session.user ? true : false;
        currContent = currContent.replace("<!--LOGOUT_LINK-->", isLoggedIn ? logoutHTML : "");
        
        currContent = currContent.replace("<!--ANIMAL_DISPLAY-->", animalDisplay);
        const sendJSTop = `
    <!DOCTYPE html>
        <html lang="en">
            <head>
                <meta charset="UTF-8">
                <title> Browse Current Pets | Nameer's Adoption Center </title>
                <link rel="stylesheet" href="/CSS/style8_take2.css">
            </head>
            <body>`;

        const sendJSBottom = `
                <script src="/FrontEnd JS/project.js"></script>
            </body>
        </html>`;

        res.send(sendJSTop + header + currContent + footer + sendJSBottom);
    }

    catch(err){
        console.log("Issue with file:", err);
    }

});

// Function that checks if age correspond to the ageRange it is being compared to
function processAgeRange(ageRange, age){
    switch(ageRange){
        case "range0-1":
            return age>=0 && age<=1;
        case "range1-4":
            return age>1 && age<=4;
        case "range4-7":
            return age>4 && age<=7;
        case "range7-10":
            return age>7 && age<=10;
        case "range10+":
            return age>10;
        case "dnm":
            return true;
        default:
            return false;
    }

}

// Cat care page
app.get('/cat-care', (req, res) => {
    loadPage("HTML/cat_care.html", res, "Cat Care | Nameer's Adoption Center");
});

// Give a pet away page
app.get('/pet-to-giveaway', (req, res) => {
    let user = req.session.user;
    // If user is not logged in load the log in page
    if(!user)
        loadPage("HTML/login.html", res, "Pet to Give Away | Nameer's Adoption Center");
    else
    // Else load the give a pet away page
        loadPage("HTML/pet_giveaway.html", res, "Pet to Give Away | Nameer's Adoption Center");
});

// Login processing page
app.post('/login',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;
    // Check if username and pass word are in the login.txt file
    if(login(username, password)){
        // Login with that current user and redirect to give a pet away page
        req.session.user = username;
        res.redirect('/pet-to-giveaway');
    }
    else{
        // Otherwise redirect back to the give a pet away page with query success = 2
        res.redirect('/pet-to-giveaway?success=2');
    }
    
})

// Processses the give a pet away form and appends it to the availablePets.txt
app.post('/processPetGiveaway', (req,res)=>{
    const petType = req.body.petType;
    const breed = req.body.breed;
    const age = req.body.age;
    const gender = req.body.gender;
    const alongDogs = req.body.alongDogs ? "Yes": "No";
    const alongCats = req.body.alongCats ? "Yes": "No";
    const alongChild = req.body.alongChild ? "Yes": "No";
    const bragAnimal = req.body.bragAnimal ;
    const nameOwner = req.body.nameOwner ;
    const emailOwner = req.body.emailOwner ;

    const user = req.session.user;

    let id = 1;

    try {
        const data = fs.readFileSync(availablePetsFile, "utf-8");
        if (data.trim() !== "") {
            const lines = data.trim().split("\n");
            id = lines.length + 1;
        }
        console.log("File reading successful!");
        
    } 
    catch (err) {
        console.log("Issue with file:", err);
    }

    const petEntry = `${id}:${user}:${petType}:${breed}:${age}:${gender}:${alongDogs}:${alongCats}:${alongChild}:${bragAnimal}:${nameOwner}:${emailOwner}\n`;

    try {
        fs.appendFileSync(availablePetsFile, petEntry);
        console.log(`File appending has been successful! for: ${petEntry}`);
        
        res.redirect('/pet-to-giveaway?success=1');
    } 

    catch (err) {
        console.log("File appending unsuccessful!", err);
        res.redirect('/pet-to-giveaway?success=0');
    }
        
});

// Contact page
app.get('/contact', (req, res) => {
    loadPage("HTML/contact.html", res, "Contact | Nameer's Adoption Center");
});

// Privacy page
app.get('/privacy', (req, res) => {
    loadPage("HTML/privacy_disclaimer.html", res, "Privacy/Disclaimer | Nameer's Adoption Center");
});

// Create an account page
app.get('/create-account',(req, res)=>{
    loadPage("HTML/createAccount.html", res, "Create an Account | Nameer's Adoption Center");
})

// Processes the creating an account form
app.post('/account',(req,res)=>{
    const username = req.body.username;
    const password = req.body.password;

    // If the username is not available, redirect back to the create an account page with query success = 0
    if (!verifyUsernameAvailability(username)){
        res.redirect('/create-account?success=0');
    }
    // Otherwise append it in the login.txt file
    else{
        const accountEntry = `${username}:${password}\n`;

        try{
            fs.appendFileSync(loginFile,accountEntry);
            console.log(`Successfully created account for user ${username} and appended in login.txt`);
            res.redirect('/create-account?success=1');
            
        }
        catch (err) {
            console.log("File appending unsuccessful!", err);
            res.redirect('/create-account?success=0');
        }
    }
});

// Logout link that destroys the current session and logs the user out
app.get('/logout',(req,res)=>{
    const user = req.session.user;
    req.session.destroy(err => {
        if (err) {
            console.log("Error destroying session:", err);
            return res.send("Error logging out.");
        }
        console.log(`${user} has logged out successfully! `);
        res.redirect('/?success=3');
    });

})

// Function that loads a page by sending the content of header, footer and reading content from the relativePath file
function loadPage(relativePath, res, titlePage) {
    const base = path.join(__dirname, "../public");

    const header = fs.readFileSync(path.join(base, "Components/header.html"), "utf-8");
    let content = fs.readFileSync(path.join(base, relativePath), "utf-8");
    const footer = fs.readFileSync(path.join(base, "Components/footer.html"), "utf-8");

    const logoutHTML = `<li><a href="/logout">Logout <span>></span></a></li>`;
    const isLoggedIn = res.req.session.user ? true : false;

    // Inject logout link if user is logged in
    content = content.replace("<!--LOGOUT_LINK-->", isLoggedIn ? logoutHTML : "");

    // Final HTML structure using template literals
    const fullPage = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>${titlePage}</title>
    <link rel="stylesheet" href="/CSS/style8_take2.css">
</head>
<body>
    ${header}
    ${content}
    ${footer}
    <script src="/FrontEnd JS/project.js"></script>
</body>
</html>`;

    res.send(fullPage);
}

// Function that checks if login information is correct
function login(username, password){

    try{
        const data = fs.readFileSync(loginFile,"utf-8");
        const lines = data.split("\n");
        for(let i = 0; i<lines.length; i++){
            const [userLog,passLog] = lines[i].split(":");
            if (username === userLog.trim() && password === passLog.trim()){
                console.log(`${username} is now connected.`);
                return true;
            }
                
        }
        return false;
    }

    catch(err){
        console.log("Issue with file:", err);
    }
    
}

// Function that verifies if the username is available (not repeated in login.txt)
function verifyUsernameAvailability(username){
    try{
        const data = fs.readFileSync(loginFile,"utf-8");
        const lines = data.split("\n");
        for(let i = 0; i<lines.length; i++){
            const [userLog,passLog] = lines[i].split(":");
            if(username.trim() === userLog.trim()){
                console.log(username + " is already taken");
                return false;
            }
        }
        return true;
    }
    catch (err) {
        console.log("Issue with file:", err);
    }
    
}

app.listen(PORT,()=>{
console.log(`Server running on port ${PORT}`);
})