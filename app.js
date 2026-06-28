// OpenWeatherMap API details
const apiKey = "YOUR_API_KEY_HERE"; // <--- Inga unga OpenWeatherMap free API key-ah podunga
const apiUrl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherBox = document.getElementById("weather-box");
const errorDiv = document.getElementById("error-message");

// Async function to fetch data using Fetch API and async/await
async function checkWeather(city) {
    try {
        // Resetting UI states
        errorDiv.style.display = "none";
        
        const response = await fetch(apiUrl + city + `&appid=${apiKey}`);
        
        // Comprehensive Error Handling for failed network/status requests
        if (!response.ok) {
            if (response.status === 404) {
                throw new Error("City not found. Please enter a valid city.");
            } else if (response.status === 401) {
                throw new Error("Invalid API Key. Please check your key.");
            } else {
                throw new Error("Failed to fetch weather data. Try again later.");
            }
        }

        // Parsing complex nested JSON object
        const data = await response.json();

        // Dynamically rendering nested data to DOM
        document.getElementById("city-name").innerText = data.name;
        document.getElementById("temp").innerText = Math.round(data.main.temp) + "°C";
        document.getElementById("humidity").innerText = data.main.humidity + "%";
        document.getElementById("wind-speed").innerText = data.wind.speed + " km/h";

        // Displaying the weather details box
        weatherBox.style.display = "block";

    } catch (error) {
        // Handling and displaying error messages dynamically
        weatherBox.style.display = "none";
        errorDiv.innerText = error.message;
        errorDiv.style.display = "block";
    }
}

// Search functionality triggers
searchBtn.addEventListener("click", () => {
    if (searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});

searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter" && searchBox.value.trim() !== "") {
        checkWeather(searchBox.value);
    }
});