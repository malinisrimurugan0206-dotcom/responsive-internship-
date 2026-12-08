// Internship Data
const internships = [
    {
        title: "Frontend Developer",
        company: "Tech Solutions",
        category: "Web Development",
        location: "Remote",
        duration: "3 Months",
        stipend: "₹8,000/month"
    },
    {
        title: "Python Developer",
        company: "Code Academy",
        category: "Python",
        location: "Chennai",
        duration: "2 Months",
        stipend: "₹10,000/month"
    },
    {
        title: "UI/UX Designer",
        company: "Creative Studio",
        category: "UI/UX Design",
        location: "Bangalore",
        duration: "3 Months",
        stipend: "₹7,000/month"
    },
    {
        title: "Data Science Intern",
        company: "Data Works",
        category: "Data Science",
        location: "Remote",
        duration: "4 Months",
        stipend: "₹12,000/month"
    },
    {
        title: "React Developer",
        company: "Web Creators",
        category: "Web Development",
        location: "Chennai",
        duration: "3 Months",
        stipend: "₹9,000/month"
    },
    {
        title: "Python Intern",
        company: "Smart Tech",
        category: "Python",
        location: "Remote",
        duration: "2 Months",
        stipend: "₹6,000/month"
    }
];

// Get HTML Elements
const internshipContainer = document.getElementById("internshipContainer");
const searchInput = document.getElementById("searchInput");
const categoryFilter = document.getElementById("categoryFilter");
const locationFilter = document.getElementById("locationFilter");
const noResults = document.getElementById("noResults");

// Display Internship Cards
function displayInternships(internshipList) {

    internshipContainer.innerHTML = "";

    if (internshipList.length === 0) {
        noResults.hidden = false;
        return;
    }

    noResults.hidden = true;

    internshipList.forEach((internship) => {

        const card = document.createElement("article");
        card.className = "internship-card";

        const title = document.createElement("h3");
        title.textContent = internship.title;

        const company = document.createElement("p");
        company.textContent = "Company: " + internship.company;

        const category = document.createElement("p");
        category.textContent = "Category: " + internship.category;

        const location = document.createElement("p");
        location.textContent = "Location: " + internship.location;

        const duration = document.createElement("p");
        duration.textContent = "Duration: " + internship.duration;

        const stipend = document.createElement("p");
        stipend.textContent = "Stipend: " + internship.stipend;

        const applyButton = document.createElement("button");
        applyButton.type = "button";
        applyButton.textContent = "Apply Now";

        applyButton.addEventListener("click", () => {
            alert("You selected " + internship.title + " at " + internship.company);
        });

        card.append(
            title,
            company,
            category,
            location,
            duration,
            stipend,
            applyButton
        );

        internshipContainer.appendChild(card);
    });
}

// Search and Filter Function
function filterInternships() {

    const searchText = searchInput.value.toLowerCase();
    const selectedCategory = categoryFilter.value;
    const selectedLocation = locationFilter.value;

    const filteredInternships = internships.filter((internship) => {

        const matchesSearch =
            internship.title.toLowerCase().includes(searchText) ||
            internship.company.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "" ||
            internship.category === selectedCategory;

        const matchesLocation =
            selectedLocation === "" ||
            internship.location === selectedLocation;

        return matchesSearch && matchesCategory && matchesLocation;
    });

    displayInternships(filteredInternships);
}

// Event Listeners
searchInput.addEventListener("input", filterInternships);
categoryFilter.addEventListener("change", filterInternships);
locationFilter.addEventListener("change", filterInternships);

// Initial Display
displayInternships(internships);