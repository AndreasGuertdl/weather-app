const express = require('express');
const path = require('path');
const app = express();

app.listen(3000, () => console.log("Weather App on http://localhost:3000/"));

app.use(express.static(path.resolve('../public')));

app.get('/city/:info', async (request, response) => {
    const city = request.params.info;

    const apiKey = "";

    try {


        const path = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

        const apiResponse = await fetch(path);
        const apiData = await apiResponse.json();

        const weatherInfo = {
            name: apiData.sys.name,
            temperature: apiData.main.temp,
            humidity: apiData.main.humidity,
            wind: apiData.wind.speed,
            description: apiData.weather.description
        };

        response.send(JSON.stringify(weatherInfo, null, 2));
    } catch (err) {
        response.status(500).send({ error: "We could not find this city..." });
    }
})