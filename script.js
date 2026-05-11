// Get elements
const searchBox = document.getElementById("searchBox");
const items = document.querySelectorAll("#itemList li");
const noResults = document.getElementById("noResults");

// Add typing event
searchBox.addEventListener("keyup", function () {

    // Get typed text
    let searchText = searchBox.value.toLowerCase();

    let matchFound = false;

    // Loop through all items
    items.forEach(function(item) {

        let itemText = item.textContent.toLowerCase();

        // Check match
        if (itemText.includes(searchText)) {

            item.style.display = "block";
            matchFound = true;

        } else {

            item.style.display = "none";

        }
    });

    // Show/Hide no result message
    if (matchFound) {
        noResults.style.display = "none";
    } else {
        noResults.style.display = "block";
    }

});