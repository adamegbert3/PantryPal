
**SCHEDULE:**
December 2 — Set the boundaries and get organized
•	Confirm the final submission time in I-Learn.
•	Request an instructor consultation for December 8–10, or December 11 at the latest. His announcement says to meet before December 12.
•	Make one checklist containing every rubric requirement.
•	Set the final scope: add, view, edit, and delete pantry items; maintain a shopping list.
•	Move barcode scanning, recipes, and automatic reminders to a “later” list.
•	Save your current work and confirm the published homepage opens.
Done when: you know what you are building, how it earns rubric credit, and when you will meet with your instructor.


December 3 — Connect the pages and fix the foundation
•	Replace the homepage’s # navigation links with real page links.
•	Put consistent navigation on all four pages.
•	Add a main heading and main content area to the empty pages.
•	Correct the stray closing tags and unfinished sections in the existing HTML.
•	Replace the problematic colors with a readable, consistent palette.
•	Check that each page fits a narrow phone screen without horizontal scrolling.
Done when: you can navigate through the whole site and read everything comfortably.


December 4 — Complete the item form
•	Put the item inputs inside a real form.
•	Add item name, category, location, quantity, minimum quantity, and optional expiration date.
•	Connect every label to its input.
•	Require the essential fields and prevent negative quantities.
•	Give Save and Cancel the correct button behavior.
•	Test blank fields, negative numbers, and a valid example.
Done when: the form accepts sensible information and clearly identifies invalid input. Saving data comes next.


December 5 — Fetch data and display pantry items
•	Create a small JSON file containing about five sample pantry items.
•	Give each item a unique ID and the same fields as your form.
•	Create a JavaScript module that fetches the JSON.
•	Import that function into the pantry page’s JavaScript.
•	Display each item’s name, quantity, and location from the fetched data.
•	Show a helpful message if the data cannot load.
Done when: the pantry list comes from fetched JSON and your modules actually import/export functionality.


December 6 — Make items save and stay saved
•	Create shared functions for reading and saving pantry data in local storage.
•	Load sample JSON only when no saved pantry exists.
•	Display saved pantry items when the page opens.
•	Connect the form’s Save button to create a new item.
•	Add a working Delete button to pantry items.
•	Test adding, refreshing, deleting, and refreshing again—including deleting every item.
Done when: your changes survive a refresh and deleted items stay deleted.


December 7 — Make editing work through URL parameters
•	Give each pantry item an edit link such as item.html?id=123.
•	Read the item ID from the URL.
•	Fill the form with that item’s existing information.
•	Save changes to the existing item without creating a duplicate.
•	Handle an unknown item ID with a helpful message.
•	Confirm Cancel returns to the pantry without saving changes.
Done when: you can add an item, reopen it, edit it, refresh, and see the updated information.
This is a useful checkpoint: if saving and editing still do not work, get help that day and bring the specific problem to your consultation.


December 8 — Finish a simple shopping list
•	Create functions to save and load the shopping list.
•	Add an “Add to Shopping List” button to pantry items.
•	Display added items on the shopping page.
•	Prevent accidental duplicate entries.
•	Add a Remove button and an empty-list message.
•	Refresh the page and confirm the list remains correct.
Done when: someone can identify something they need, put it on the shopping list, and remove it after shopping.
Automatic low-stock additions can wait; a working button keeps this manageable.


December 9 — Finish the required interface features
•	Replace placeholder homepage statistics with real item counts.
•	Remove statistics for features you are not implementing.
•	Make the navigation open and close in the small-screen view.
•	Keep navigation horizontal and visible in the large-screen view.
•	Add one simple CSS animation, such as a saved-item confirmation.
•	Make sure buttons, success messages, and empty states clearly explain what is happening.
Done when: every required feature has a working implementation. Stop adding features after today.


December 10 — Test the complete application
•	Test adding, saving, editing, and deleting an item.
•	Test shopping-list additions and removals.
•	Test the site at phone, tablet, and desktop widths.
•	Navigate using only the keyboard; check visible focus and menu operation.
•	Run Lighthouse and record accessibility, performance, and best-practices results.
•	Write down the specific failures that need fixing.
Target accessibility of at least 90; your teacher also calls for performance and best-practices scores in the 90s.
Done when: you have tested the actual user journey and have a short, specific repair list.


December 11 — Fix problems and prepare the submission
•	Address the instructor’s highest-priority feedback.
•	Fix broken behavior before cosmetic details.
•	Correct remaining contrast, labeling, and mobile-layout problems.
•	Recheck the affected features and Lighthouse results.
•	Record where each rubric requirement is demonstrated.
•	Finish any required progress report, AI-use explanation, or audit reflection; verify the exact submission requirements in I-Learn.
Done when: the application works, the supporting material is ready, and you can explain the code you used.


December 12 — Final check and submit
•	Save and publish the final version.
•	Open the published site and test its navigation.
•	Add, edit, and delete one test item on the published version.
•	Confirm the shopping list and mobile menu work there.
•	Submit the correct live link and all required supporting material.
•	Reopen your submission and save the submission confirmation.
