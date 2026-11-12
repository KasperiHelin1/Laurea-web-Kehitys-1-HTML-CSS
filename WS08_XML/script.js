
 // Store your OpenWeatherMap API key.
const apiKey = "YOUR_API_KEY_HERE"; // Replace with your actual API key from OpenWeatherMap.

// Find the HTML elements.
const weatherdata = document.querySelector("#weatherdata");
const fetchWeather = document.querySelector("#fetchWeather");
const citySelect = document.querySelector("#city");
const citySearch = document.querySelector("#citysearch");
const searchButton = document.querySelector("#search");

// Function to fetch weather data from the API.
async function getWeather(city) {

    // Display a loading message.
    weatherdata.textContent = "Haetaan säätietoja...";

    try {

        // Send a GET request to OpenWeatherMap API.
        // units=metric gives temperature in Celsius.
        // mode=xml requests XML data.
        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&mode=xml&appid=${apiKey}`
        );

        // Check if the request was successful.
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }

        // Read the response as XML text.
        const xmlText = await response.text();

        // Convert XML text into an XML document.
        const parser = new DOMParser();
        const xmlDoc = parser.parseFromString(xmlText, "application/xml");

        // Check if the XML contains parsing errors.
        if (xmlDoc.querySelector("parsererror")) {
            throw new Error("XML:n lukeminen epäonnistui");
        }

        // Get weather information from XML.
        const temperature = xmlDoc.querySelector("temperature").getAttribute("value");
        const humidity = xmlDoc.querySelector("humidity").getAttribute("value");
        const clouds = xmlDoc.querySelector("clouds").getAttribute("value");

        // Clear previous weather information.
        weatherdata.innerHTML = "";

        // Create elements for the weather information.
        const title = document.createElement("h3");
        title.textContent = city;

        const temp = document.createElement("p");
        temp.textContent = `Lämpötila: ${temperature} °C`;

        const humid = document.createElement("p");
        humid.textContent = `Ilmankosteus: ${humidity} %`;

        const cloud = document.createElement("p");
        cloud.textContent = `Pilvisyys: ${clouds} %`;

        // Display weather information on the page.
        weatherdata.appendChild(title);
        weatherdata.appendChild(temp);
        weatherdata.appendChild(humid);
        weatherdata.appendChild(cloud);

    } catch (error) {

        // Display an error message.
        weatherdata.textContent =
            "Säätietojen haku epäonnistui: " + error.message;

    }
}

// Exercise 1: Fetch Helsinki weather when button is clicked.
fetchWeather.addEventListener("click", function () {
    getWeather("Helsinki");
});

// Exercise 2: Fetch weather when city is selected.
citySelect.addEventListener("change", function () {
    const city = citySelect.value;
    getWeather(city);
});

// Exercise 3: Search weather by city name.
searchButton.addEventListener("click", function () {

    const city = citySearch.value.trim();

    // Check that the input is not empty.
    if (city === "") {
        weatherdata.textContent = "Kirjoita kaupungin nimi!";
        return;
    }

    getWeather(city);
});

// Allow searching by pressing Enter.
citySearch.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchButton.click();
    }

});
