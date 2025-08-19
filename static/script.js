// --- JavaScript for Diabetes Prediction Form ---
// This script handles form submission, sends data to the Flask API, 
// and displays the prediction result in a user-friendly way.

// Confirm the script is loaded
console.log("JavaScript file loaded successfully!");

// --- Step 1: Get a reference to the form element ---
const predictionForm = document.getElementById('prediction-form');

// --- Step 2: Get the existing container to display results ---
const resultContainer = document.getElementById('result-container');

// --- Step 3: Listen for form submission ---
predictionForm.addEventListener('submit', function(event) {
    event.preventDefault(); // Prevent page reload
    console.log("Form submission detected!");

    // --- Step 4: Gather and clean form data ---
    const formData = new FormData(predictionForm);
    const data = Object.fromEntries(formData.entries());

    // Convert all values to numbers
    for (const key in data) {
        data[key] = parseFloat(data[key]);
    }

    console.log("Cleaned form data:", data);

    // --- Step 5: Prepare JSON payload ---
    const jsonPayload = JSON.stringify(data);
    console.log("JSON payload:", jsonPayload);

    // --- Step 6: Send POST request to Flask API ---
    fetch('http://127.0.0.1:5000/predict', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: jsonPayload
    })
    .then(response => {
        if (!response.ok) {
            throw new Error(`Server responded with an error: ${response.status}`);
        }
        return response.json();
    })
    .then(predictionData => {
        console.log("Prediction received:", predictionData);

        // --- Step 7: Display the result on the page ---
        resultContainer.style.display = 'block';
        if (predictionData.prediction_label === "Diabetic") {
            resultContainer.style.backgroundColor = '#ffcccc';
            resultContainer.style.color = '#990000';
        } else {
            resultContainer.style.backgroundColor = '#ccffcc';
            resultContainer.style.color = '#006600';
        }

        const probabilityText = predictionData.probability !== null
            ? ` (Confidence: ${(predictionData.probability * 100).toFixed(2)}%)`
            : '';

        resultContainer.innerHTML = `Prediction: <strong>${predictionData.prediction_label}</strong>${probabilityText}`;
    })
    .catch(error => {
        console.error("Error communicating with the API:", error);
        resultContainer.style.display = 'block';
        resultContainer.style.backgroundColor = '#ffe6e6';
        resultContainer.style.color = '#990000';
        resultContainer.innerHTML = `Error: ${error.message}`;
    });
});
