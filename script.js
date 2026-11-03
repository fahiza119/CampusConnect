const opportunities = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "ABC Technologies",
        category: "Internship",
        skills: "HTML, CSS, JavaScript"
    },

     {
        id: 2,
        title: "Python Developer",
        company: "Tech Solutions",
        category: "Job",
        skills: "Python, Django"
    },

     {
        id: 3,
        title: "MERN Stack Intern",
        company: "Innovate Labs",
        category: "Internship",
        skills: "React, Node.js, MongoDB"
    },

     {
        id: 4,
        title: "MERN Stack Developer",
        company: "Tech Labs",
        category: "Job",
        skills: "React, Node.js, MongoDB"
    },

     {
        id: 5,
        title: "Backend Developer",
        company: "XYZ Technologies",
        category: "Internship",
        skills: "React, Node.js, MongoDB"
    },

     {
        id: 6,
        title: "Frontend Intern",
        company: "Bright Labs",
        category: "Internship",
        skills: "Python, Django"
    }
];

const opportunityList = document.querySelector("#opportunity-list");
const searchInput = document.getElementById("search-input");
const categoryFilter = document.getElementById("category-filter");
const noResults = document.getElementById("no-results");
const favoritesToggle = document.getElementById("favorites-toggle");

// Load saved favourite IDs
let savedIds = [];

try{
    const savedData = localStorage.getItem("savedOpportunities");

    if (savedData !== null) {
        const parsedData = JSON.parse(savedData);

        if(Array.isArray(parsedData)){
            savedIds = parsedData.filter((id) => 
            Number.isInteger(id) && 
            opportunities.some((opportunity) => opportunity.id===id)
        );
        }
    }
}
catch(error){
    console.log("Could not load favourites:" , error);
    }

    // Is the user viewing favourites only?
    let showFavorites = false;

    // save favourites to localstorage
    function saveFavorites() {
        try {
            localStorage.setItem("savedOpportunities", JSON.stringify(savedIds)
        );
        }
        catch(error) {
            console.log("Could not save favorites:", error);
            alert("Unable to save favourites in this browser.");
        }
    }
    
// Display opportunities
function displayOpportunities(){
        // Get the user's search text
        const searchText = searchInput.value.toLowerCase().trim();

        // Get the selected category
        const selectedCategory = categoryFilter.value;

        // filter the opportunities
        const filteredOpportunities = opportunities.filter((opportunity) => {

            const title = opportunity.title.toLocaleLowerCase();
            const company = opportunity.company.toLocaleLowerCase();

            const matchesSearch = title.includes(searchText) || company.includes(searchText);

            const matchesCategory = selectedCategory === "All" || opportunity.category === selectedCategory;

            const isSaved = savedIds.includes(opportunity.id);

            const matchesFavorites = !showFavorites || isSaved;

            return matchesSearch  && matchesCategory && matchesFavorites;
        });

        // Clear the old cards before displaying the new results
        opportunityList.innerHTML = "";

        // show or hide the no-results message
        noResults.hidden = filteredOpportunities.length > 0;

        // update the toggle button text
        favoritesToggle.textContent = showFavorites ? "Show All Opportunities" : "Show Favourites";

        // Create cards for matchng opportunities
        filteredOpportunities.forEach((opportunity) => {

        const card = document.createElement("article");
        card.className = "card";

        const title = document.createElement("h3");
        title.textContent = opportunity.title;

        const company = document.createElement("p");
        company.textContent = opportunity.company;

        const category = document.createElement("p");
        category.textContent = "Type: " + opportunity.category;

        const skills = document.createElement("p");
        skills.textContent = "Skills: " + opportunity.skills;

        const detailsButton = document.createElement("button");
        detailsButton.textContent = "View Details";
        detailsButton.type = "button";
        
        const saveButton = document.createElement("button");
        saveButton.type = "button";

        const isSaved= savedIds.includes(opportunity.id);

        saveButton.textContent = isSaved ? "Remove Saved" : "Save";

        saveButton.className = isSaved ? "saved-btn" : "save-btn";

        // save or remove favourites
        saveButton.addEventListener("click", () => {
            if(savedIds.includes(opportunity.id)) {
                savedIds = savedIds.filter((id) => id !== opportunity.id);
            }
            else {
                savedIds.push(opportunity.id);
            }
            saveFavorites();
            displayOpportunities();
        });

        card.appendChild(title);
        card.appendChild(company);
        card.appendChild(category);
        card.appendChild(skills);
        card.appendChild(detailsButton);
        card.appendChild(saveButton);

        opportunityList.appendChild(card);
    });
}

searchInput.addEventListener("input", displayOpportunities);
categoryFilter.addEventListener("change", displayOpportunities);
favoritesToggle.addEventListener ("click", () => {
    showFavorites = !showFavorites;
    displayOpportunities();
});
displayOpportunities();

const registerForm = document.querySelector("#register-form");
const nameInput = document.querySelector("#name");
const emailInput = document.querySelector("#email");
const courseInput = document.querySelector("#course");
const passwordInput = document.querySelector("#password");
const formMessage = document.querySelector("#form-message");

registerForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = nameInput.value.trim();
    const email = emailInput.value.trim();
    const course = courseInput.value;
    const password = passwordInput.value;

    if (!name || !email || !course || !password) {
        formMessage.textContent = "Please fill in all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){
        formMessage.textContent = "Please enter a valid email.";
        return;
    }

    if(password.length < 6) {
        formMessage.textContent = "Password must contain atleast 6 characters.";
        return;
    }

    formMessage.textContent ="Registration form validated success.";
    registerForm.reset();
});