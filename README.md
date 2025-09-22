# Pet Adoption Web Application

This project is a web-based platform for browsing, adopting, and giving away pets. It features a user-friendly interface for both pet seekers and pet owners, with dedicated pages for browsing available pets, learning about pet care, and managing user accounts.

## Tech Stack
- **Frontend:** HTML, CSS, JavaScript
- **Backend:** Node.js
- **File Storage:** Plain text files for data persistence (available pets, user logins)
- **Server Runtime:** Node.js (server.js)

## Project Structure

```
Exercice 4/
│
├── BackEnd JS/
│   ├── server.js                # Node.js backend server
│   └── txtFiles/
│       ├── availablePet.txt     # List of available pets
│       └── login.txt            # User login data
│
├── public/
│   ├── Components/
│   │   ├── footer.html          # Footer component
│   │   └── header.html          # Header component
│   ├── CSS/
│   │   └── style8_take2.css     # Main stylesheet
│   ├── FrontEnd JS/
│   │   └── project.js           # Frontend JavaScript logic
│   ├── HTML/
│   │   ├── browse_pets.html     # Browse pets page
│   │   ├── cat_care.html        # Cat care info
│   │   ├── contact.html         # Contact form
│   │   ├── createAccount.html   # Account creation page
│   │   ├── dog_care.html        # Dog care info
│   │   ├── find_cat.html        # Find a cat page
│   │   ├── find_dog.html        # Find a dog page
│   │   ├── home.html            # Home page
│   │   ├── login.html           # Login page
│   │   ├── pet_giveaway.html    # Pet giveaway form
│   │   └── privacy_disclaimer.html # Privacy disclaimer
│   └── image/
│       ├── linkedin_headshot.jpg
│       └── nac_logo.png
│
└── README.md                    # Project documentation
```

## Features
- Browse available pets for adoption
- Give away pets to new homes
- User account creation and login
- Informational pages on pet care
- Responsive and modern UI

## Getting Started

1. **Install Node.js** (if not already installed)
2. **Set up data files:**
   - Navigate to `BackEnd JS/txtFiles/`
   - Copy `login.txt.example` to `login.txt`
   - Copy `availablePet.txt.example` to `availablePet.txt`
   - Edit these files with your initial data (or leave empty for fresh start)
3. Navigate to the `BackEnd JS` folder:
   ```powershell
   cd "BackEnd JS"
   ```
4. Start the backend server:
   ```powershell
   node server.js
   ```
5. Open your browser and go to `http://localhost:4000` (or whatever your port number is) to use the application.

## Data Files
The application uses text files for data storage:
- `login.txt` - User accounts (username:password format)
- `availablePet.txt` - Available pets data
- These files are ignored by Git for privacy but example templates are provided

## Credits
- Developed for SOEN 287 Assignment 3
- Images and icons: [LinkedIn Headshot], [NAC Logo]


