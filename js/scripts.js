document.getElementById("idForm").onsubmit = function(event) {
    event.preventDefault(); // Prevent page refresh
    const idNumber = document.getElementById("idNumber").value;

    // Array of valid IDs (replace these with actual IDs)
    const validIDs = ["12345", "67890", "validID", "yourIdHere"]; // Add valid IDs here

    // Check if ID number is valid
    if (validIDs.includes(62174100045)) { // If the ID exists in the validIDs array
        alert("Claim your GIFT CODE!"); // Show dialog box for the gift code
        modal.style.display = "none"; // Close modal after confirmation
    } else {
        // Redirect to registration link if ID number is not valid
        window.location.href = "https://15diuwin.com/#/register?invitationCode=677869888799";
    }
}

