const ContactNameInput = document.getElementById("name");
const ContactEmailInput = document.getElementById("email");
const Contactform = document.getElementById("contact-form");

// ==========================================
// TASK 9.1: SELECTING ELEMENTS
// ==========================================

// 1. getElementById - returns SINGLE element
const header = document.getElementById("main-header");
console.log("1. getElementById (header):", header);

// 2. getElementsByClassName - returns HTMLCollection (live collection)
const contents = document.getElementsByClassName("content");
console.log("2. getElementsByClassName (contents):", contents);
console.log("   Number of content elements:", contents.length);

// 3. getElementsByTagName - returns HTMLCollection (live collection)
const paragraphs = document.getElementsByTagName("p");
console.log("3. getElementsByTagName (paragraphs):", paragraphs);
console.log("   Number of p elements:", paragraphs.length);

// 4. querySelector - returns FIRST match only
const firstLink = document.querySelector(".nav-link");
console.log("4. querySelector (first nav-link):", firstLink);

// 5. querySelectorAll - returns NodeList (static collection)
const allLinks = document.querySelectorAll(".nav-link");
console.log("5. querySelectorAll (all nav-links):", allLinks);
console.log("   Number of links:", allLinks.length);


// ==========================================
// PRACTICE EXERCISES - Your Solutions
// ==========================================

// 1. The h1 element
const h1 = document.querySelector('h1');
// OR: const h1 = document.getElementsByTagName('h1')[0];
console.log("\nPractice 1 - h1:", h1);

// 2. All elements with class "content"
const allContents = document.querySelectorAll('.content');
// OR: const allContents = document.getElementsByClassName('content');
console.log("Practice 2 - all contents:", allContents);

// 3. The form with id "contact-form"
const contactForm = document.getElementById('contact-form');
// OR: const contactForm = document.querySelector('#contact-form');
console.log("Practice 3 - form:", contactForm);

// 4. The email input
const emailInput = document.getElementById('email');
// OR: const emailInput = document.querySelector('#email');
// OR: const emailInput = document.querySelector('input[type="email"]');
console.log("Practice 4 - email input:", emailInput);

// 5. All list items in the nav
const navListItems = document.querySelectorAll('.nav-list li');
// OR: const navListItems = document.querySelectorAll('nav li');
console.log("Practice 5 - nav list items:", navListItems);

// 6. The first .nav-link
const firstNavLink = document.querySelector('.nav-link');
console.log("Practice 6 - first nav-link:", firstNavLink);

// 7. The last paragraph
const allParagraphsList = document.querySelectorAll('p');
const lastParagraph = allParagraphsList[allParagraphsList.length - 1];
console.log("Practice 7 - last paragraph:", lastParagraph);


// ==========================================
// KEY DIFFERENCES TO REMEMBER
// ==========================================

/*
HTMLCollection (getElementsBy*) vs NodeList (querySelectorAll):
- HTMLCollection is LIVE - updates automatically when DOM changes
- NodeList is STATIC - snapshot at time of selection
- Both are array-like but not real arrays

getElementById vs querySelector:
- getElementById is faster (direct lookup)
- querySelector is more flexible (CSS selectors)

querySelector vs querySelectorAll:
- querySelector returns first match or null
- querySelectorAll returns all matches (NodeList)
*/
// ==========================================
// TASK 9.2: TRAVERSING THE DOM
// ==========================================

const navElement = document.querySelector("nav");

// PARENT navigation
console.log("\n--- PARENT ---");
console.log("nav.parentElement:", navElement.parentElement);  // <header>

// CHILDREN navigation
console.log("\n--- CHILDREN ---");
console.log("nav.children:", navElement.children);                    // HTMLCollection of children
console.log("nav.firstElementChild:", navElement.firstElementChild);  // <ul>
console.log("nav.lastElementChild:", navElement.lastElementChild);    // <ul>

// SIBLINGS navigation
const article = document.querySelector("article");
console.log("\n--- SIBLINGS ---");
console.log("article.nextElementSibling:", article.nextElementSibling);         // <section>
console.log("article.previousElementSibling:", article.previousElementSibling); // null (no sibling before article)

// DESCENDANTS - query within a specific element
const navLinks = navElement.querySelectorAll("a");  // Only links inside nav
console.log("\n--- DESCENDANTS ---");
console.log("Links inside nav:", navLinks);


// ==========================================
// PRACTICE TASKS - Solutions
// ==========================================

console.log("\n--- PRACTICE TASKS ---");

// 1. Select the header, then navigate to the nav inside it
const headerElement = document.getElementById('main-header');
const navInsideHeader = headerElement.querySelector('nav');
// OR: const navInsideHeader = headerElement.children[1]; // if nav is 2nd child
console.log("1. Nav inside header:", navInsideHeader);

// 2. Select the first nav-link, then get its parent li
const firstLinkElement = document.querySelector('.nav-link');
const parentLi = firstLinkElement.parentElement;
console.log("2. Parent li of first link:", parentLi);

// 3. Select the article, then get its next sibling (section)
const nextSection = article.nextElementSibling;
console.log("3. Next sibling of article:", nextSection);

// 4. Select the ul, then get all its child li elements
const ulElement = document.querySelector('.nav-list');
const allLiChildren = ulElement.children;  // HTMLCollection
// OR: const allLiChildren = ulElement.querySelectorAll('li');
console.log("4. All li children of ul:", allLiChildren);

// 5. Start from the footer and navigate up to the body
const footerElement = document.querySelector('footer');
const body = footerElement.parentElement;  // body is direct parent of footer
console.log("5. Body from footer:", body);
console.log("   Body tag name:", body.tagName);
// ==========================================
// TASK 9.3: MODIFYING CONTENT
// ==========================================

// ---------- EXERCISE 1: TEXT CONTENT ----------

const h1Element = document.querySelector('h1');

// Reading text (different properties)
console.log("\n--- TEXT CONTENT ---");
console.log("textContent:", h1Element.textContent);  // "DOM Practice" (includes hidden text)
console.log("innerText:", h1Element.innerText);      // "DOM Practice" (only visible text)

// Modifying text
h1Element.textContent = "Updated DOM Practice!";
console.log("After modification:", h1Element.textContent);


// ---------- EXERCISE 2: HTML CONTENT ----------

const articleElement = document.querySelector('article');

// Reading HTML
console.log("\n--- HTML CONTENT ---");
console.log("Current innerHTML:", articleElement.innerHTML);

// Modifying HTML (be careful with security!)
articleElement.innerHTML = `
    <h2 class="title">Updated Article Title</h2>
    <p class="content">This is completely new content.</p>
    <p class="content">Added another paragraph too!</p>
`;

// Safer alternative: textContent (escapes HTML, prevents XSS)
const userInput = "<script>alert('hack!')</script>";
// articleElement.textContent = userInput;  // Displays as plain text, not executed


// ---------- EXERCISE 3: ATTRIBUTES ----------

const link = document.querySelector('.nav-link');

console.log("\n--- ATTRIBUTES ---");

// Get attribute
console.log("getAttribute('href'):", link.getAttribute('href'));  // "#"
console.log("Property access (link.href):", link.href);          // full URL

// Set attribute
link.setAttribute('href', 'https://example.com');
console.log("After setAttribute:", link.getAttribute('href'));

// Check if attribute exists
console.log("hasAttribute('target'):", link.hasAttribute('target'));  // false

// Remove attribute
link.removeAttribute('class');  // removes class from first link

// Data attributes (custom data-* attributes)
// Add a data attribute to test: <article data-id="123" data-category="tech">
articleElement.setAttribute('data-id', '123');
articleElement.setAttribute('data-category', 'tech');

// Access data attributes via dataset property
console.log("dataset.id:", articleElement.dataset.id);              // "123"
console.log("dataset.category:", articleElement.dataset.category);    // "tech"

// Create new data attribute
articleElement.dataset.priority = "high";  // Creates data-priority="high"
console.log("New data attribute:", articleElement.dataset.priority);


// ---------- EXERCISE 4: STYLES ----------

const container = document.querySelector('.container');

console.log("\n--- STYLES ---");

// Inline styles (one property at a time)
container.style.backgroundColor = '#f0f0f0';
container.style.padding = '30px';
container.style.borderRadius = '8px';

// Multiple styles using Object.assign
Object.assign(container.style, {
    backgroundColor: '#333',
    color: 'white',
    padding: '20px',
    border: '2px solid #007bff'
});

console.log("Container styles updated - check the page!");
// ==========================================
// TASK 9.4: ADDING & REMOVING ELEMENTS
// ==========================================

// ---------- EXERCISE 1: CREATING ELEMENTS ----------

// Create new element
const newParagraph = document.createElement("p");
newParagraph.textContent = "This is a new paragraph!";
newParagraph.className = "content highlight";

// Add to the page
const articleContainer = document.querySelector("article");
articleContainer.appendChild(newParagraph);  // Add at end

// Insert before another element
const firstParagraph = articleContainer.querySelector("p");
articleContainer.insertBefore(newParagraph, firstParagraph);  // Add before first p

// Modern insertion methods
articleContainer.prepend(newParagraph);         // First child
articleContainer.append(newParagraph);          // Last child
firstParagraph.before(newParagraph);   // Before sibling
firstParagraph.after(newParagraph);    // After sibling
// Remove an element
const footerElementToRemove = document.querySelector("footer");
footerElementToRemove.remove();

// Remove child
const nav = document.querySelector("nav");
const lastLink = nav.querySelector("li:last-child");
lastLink.parentElement.removeChild(lastLink);

// Clear all children
article.innerHTML = "";  // Simple but rebuilds DOM
// OR
while (article.firstChild) {
    article.removeChild(article.firstChild);
}
// ==========================================
// TASK 10.1: EVENT LISTENERS
// ==========================================

const navItem = document.querySelector(".nav-link").parentElement;
const clone = navItem.cloneNode(true);  // true = deep clone
clone.querySelector("a").textContent = "New Link";
document.querySelector(".nav-list").appendChild(clone);
function addNavItem(text, href) {
    // Create li with a.nav-link inside
    // Add to the nav list
}

addNavItem("Blog", "/blog");
addNavItem("Portfolio", "/portfolio");
const button = document.createElement("button");
button.textContent = "Click Me";
document.body.appendChild(button);

// Adding event listeners
button.addEventListener("click", function() {
    console.log("Button clicked!");
});

// Arrow function
button.addEventListener("click", () => {
    console.log("Clicked again!");
});

// Named function (can be removed later)
function handleClick() {
    console.log("Handled!");
}
button.addEventListener("click", handleClick);

// Remove event listener
button.removeEventListener("click", handleClick);
// Mouse events
const element = document.querySelector(".some-class");
if (element) {
    element.addEventListener("click", handler);
    element.addEventListener("dblclick", handler);
    element.addEventListener("mouseenter", handler);
    element.addEventListener("mouseleave", handler);
    element.addEventListener("mousemove", handler);
}

// Define handler function
function handler(event) {
    console.log("Event triggered:", event.type);
}

// Keyboard events - define input first
const input = document.querySelector("input");
if (input) {
    input.addEventListener("keydown", handler);
    input.addEventListener("keyup", handler);
    input.addEventListener("keypress", handler);  // Deprecated
}

// Form events - define form first
const form = document.querySelector("form");
if (form) {
    form.addEventListener("submit", handler);
}
if (input) {
    input.addEventListener("focus", handler);
    input.addEventListener("blur", handler);
    input.addEventListener("input", handler);     // Real-time changes
    input.addEventListener("change", handler);    // On blur after change
}

// Window events
window.addEventListener("load", handler);
window.addEventListener("resize", handler);
window.addEventListener("scroll", handler);
// Create a counter display and buttons
// + button increases count
// - button decreases count
// Reset button sets to 0
// Count cannot go below 0
document.addEventListener("click", function(event) {
    // The element that was clicked
    console.log("Target:", event.target);
    
    // The element the listener is attached to
    console.log("Current Target:", event.currentTarget);
    
    // Event type
    console.log("Type:", event.type);
    
    // Mouse position
    console.log("Position:", event.clientX, event.clientY);
    
    // Prevent default behavior
    event.preventDefault();
    
    // Stop propagation (bubbling)
    event.stopPropagation();
});

// Keyboard events
document.addEventListener("keydown", function(event) {
    console.log("Key:", event.key);       // "a", "Enter", "Escape"
    console.log("Code:", event.code);     // "KeyA", "Enter", "Escape"
    console.log("Shift:", event.shiftKey);
    console.log("Ctrl:", event.ctrlKey);
    console.log("Alt:", event.altKey);
});
// Implement these shortcuts:
// Ctrl+S: Show "Saved!" alert (prevent actual save dialog)
// Escape: Clear all form inputs
// Ctrl+Enter: Submit form
// ==========================================
// TASK 10.3: EVENT BUBBLING & DELEGATION
// ==========================================

// Exercise 1: Understanding Bubbling (keep your existing code)
document.getElementById("grandparent").addEventListener("click", () => {
    console.log("Grandparent clicked");
});
// ... keep parent and child listeners too ...

// Exercise 2: Event Delegation - UPDATED with checkbox and ×
const taskList = document.getElementById("task-list");
const addTaskBtn = document.getElementById("add-task");
let taskCount = 3;

// ONE event listener on parent ul
taskList.addEventListener("click", function(event) {
    // Toggle completed when checkbox clicked
    if (event.target.classList.contains("task-checkbox")) {
        event.target.closest(".task").classList.toggle("completed");
        console.log("Toggled completed");
    }
    
    // Delete task when × clicked
    if (event.target.classList.contains("delete-btn")) {
        event.target.closest(".task").remove();
        console.log("Deleted task");
    }
});

// Add new tasks with checkbox and ×
if (addTaskBtn) {
    document.getElementById("add-task-btn");
addTaskBtn.addEventListener("click", () => {
    console.log("Button was clicked to add task!");
    taskCount++;
    const newTask = document.createElement("li");
    newTask.className = "task";
    newTask.innerHTML = `
        <input type="checkbox" class="task-checkbox">
        <span class="task-text">Task ${taskCount}</span>
        <span class="delete-btn">×</span>
    `;
    taskList.appendChild(newTask);
    console.log(`Added Task ${taskCount}`);
});
}

// ==========================================
// TASK 10.4: FORM HANDLING
// ==========================================

const ContactForm = document.getElementById("contact-form");
const contactNameInput = document.getElementById("name");
const contactEmailInput = document.getElementById("email");

// Helper functions
function showError(input, message) {
    input.style.borderColor = "red";
    // Remove existing error
    const existingError = input.parentElement.querySelector(".error-msg");
    if (existingError) existingError.remove();
    
    // Add error message
    const error = document.createElement("span");
    error.className = "error-msg";
    error.style.color = "red";
    error.style.fontSize = "12px";
    error.textContent = message;
    input.parentElement.appendChild(error);
}

function clearError(input) {
    input.style.borderColor = "";
    const existingError = input.parentElement.querySelector(".error-msg");
    if (existingError) existingError.remove();
}

// Name validation (real-time)
ContactNameInput.addEventListener("input", function() {
    if (this.value.length < 2) {
        showError(this, "Name must be at least 2 characters");
    } else {
        clearError(this);
    }
});

// Email validation (real-time)
ContactEmailInput.addEventListener("input", function() {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(this.value)) {
        showError(this, "Please enter a valid email");
    } else {
        clearError(this);
    }
});

// Form submission
ContactForm.addEventListener("submit", function(event) {
    event.preventDefault(); // Stop form from submitting
    
    // Check if valid
    const nameValid = ContactNameInput.value.length >= 2;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(ContactEmailInput.value);
    
    if (nameValid && emailValid) {
        alert("Form submitted successfully!");
        ContactForm.reset();
        clearError(ContactNameInput);
        clearError(ContactEmailInput);
    } else {
        alert("Please fix errors before submitting");
    }
});
// 1. Function to generate a random hex color
function getRandomColor() {
    const letters = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += letters[Math.floor(Math.random() * 16)];
    }
    return color;
}

// 2. The Logic to change heading colors
const changeColorBtn = document.getElementById("change-color-btn"); // Ensure you have this ID in HTML

changeColorBtn.addEventListener("click", () => {
    // Select all h1, h2, and h3 elements
    const headings = document.querySelectorAll("h1, h2, h3");
    
    // Generate one color for all, or a new one for each? 
    // Let's do a new random color for each heading!
    headings.forEach((heading) => {
        heading.style.color = getRandomColor();
    });
});
const addBtn = document.getElementById("add-para-btn");
const Container = document.getElementById("para-container");
let paraCount = 0; // To keep track of the numbers

addBtn.addEventListener("click", () => {
    paraCount++;

    // 1. Create the paragraph element
    const newPara = document.createElement("p");
    newPara.textContent = `Paragraph ${paraCount} `;
    
    // 2. Create the delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.style.marginLeft = "10px";

    // 3. Add functionality to the delete button
    deleteBtn.addEventListener("click", () => {
        newPara.remove(); // This removes the paragraph and the button inside it!
    });

    // 4. Put the button inside the paragraph, then the paragraph into the container
    newPara.appendChild(deleteBtn);
    container.appendChild(newPara);
});
const toggleImgBtn = document.getElementById("toggle-img-btn");

toggleImgBtn.addEventListener("click", () => {
    const allImages = document.querySelectorAll("img");

    allImages.forEach((img) => {
        // Check if the image is currently hidden
        if (img.style.display === "none") {
            img.style.display = "block"; // Show it
            toggleImgBtn.textContent = "Remove All Images";
        } else {
            img.style.display = "none";  // Hide it
            toggleImgBtn.textContent = "Show All Images";
        }
    });
});
const copyBtn = document.getElementById("copy-btn");
const sourceDiv = document.getElementById("source-element");
const targetDiv = document.getElementById("target-element");

if (copyBtn && sourceDiv && targetDiv) {
    copyBtn.addEventListener("click", () => {
        // Grab the text from source and put it in target
        targetDiv.innerText = sourceDiv.innerText;
        
        // Optional: Change the target background to show it's "new"
        targetDiv.style.backgroundColor = "#e0ffe0";
        console.log("Content Copied!");
    });
}
const themeBtn = document.getElementById("theme-toggle");

if (themeBtn) {
    themeBtn.addEventListener("click", () => {
        // Toggle the 'dark-mode' class on the entire body
        document.body.classList.toggle("dark-mode");

        // Update the button text so the user knows what happened
        if (document.body.classList.contains("dark-mode")) {
            themeBtn.textContent = "Switch to Light Mode";
        } else {
            themeBtn.textContent = "Switch to Dark Mode";
        }
    });
}   

