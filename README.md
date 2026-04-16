# Week 5: DOM Manipulation & Event Handling

## Author
- **Name:** Salma Sharleen
- **GitHub:** [@s7085751-afk](https://github.com/s7085751-afk)
- **Date:** April 16, 2026

## Project Description
A comprehensive practice project designed to master Document Object Model (DOM) manipulation. This project includes a dynamic To-Do list and a 5-day challenge series that demonstrates element selection, traversal, dynamic content creation, and theme management.

## Technologies Used
- HTML5
- CSS3
- JavaScript (ES6+)
- Git & GitHub for Version Control

## Features
- **Dynamic To-Do List:** Uses Event Delegation to manage tasks, allowing users to add, toggle completion, and delete items.
- **Interactive Daily Challenges:** Includes a random color generator, numbered paragraph creator, image visibility toggler, and content replicator.
- **Dark Mode Switcher:** A smooth theme toggle that persists across the session using CSS class manipulation.

## How to Run
1. Clone this repository:
   ```bash
   git clone [https://github.com/s7085751-afk/your-repo-name.git](https://github.com/s7085751-afk/your-repo-name.git)

# Lesson learnt
 I learned the mechanical difference between a NodeList and an HTMLCollection. I also mastered how to use event.target and .closest() to handle clicks on elements that didn't exist when the page first loaded.  

 # Challenges Faced
**Syntax Errors:** Encountered "Identifier already declared" errors which taught me the importance of unique variable naming (e.g., using paraContainer instead of a generic container).

****Null Reference Errors:** Debugged issues where JavaScript ran before the HTML elements were loaded, solved by checking if elements exist before adding listeners.

**DOM Splitting:** Resolved an issue where the To-Do list was duplicated by consolidating HTML tags and ensuring one single source of truth for the task container.
