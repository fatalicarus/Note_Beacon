// Ensure the script runs after the page loads
document.addEventListener("DOMContentLoaded", () => {
    // Select the form element
    const form = document.querySelector("form");

    // Add a submit event listener
    form.addEventListener("submit", async (event) => {
        event.preventDefault(); // Prevent default form submission

        // Gather form data
        const formData = new FormData(form);

        // Check if a response message already exists
        let responseMessage = document.getElementById("response-message");
        if (!responseMessage) {
            // Create a new response message container if it doesn't exist
            responseMessage = document.createElement("div");
            responseMessage.id = "response-message";
        }

        try {
            // Send the form data to the server
            const response = await fetch(form.action, {
                method: form.method,
                body: formData,
            });

            // Parse the JSON response
            const result = await response.json();

            // Update the message container with success or error
            responseMessage.textContent = result.success
                ? "Message sent successfully!"
                : `Error: ${result.error}`;
            responseMessage.style.color = result.success ? "green" : "red";
        } catch (error) {
            // Handle unexpected errors
            responseMessage.textContent = "An unexpected error occurred. Please try again.";
            responseMessage.style.color = "red";
        }

        // Remove any old message and add the new one after the form
        const oldMessage = document.getElementById("response-message");
        if (oldMessage) oldMessage.remove();
        form.insertAdjacentElement("afterend", responseMessage);
    });
});
