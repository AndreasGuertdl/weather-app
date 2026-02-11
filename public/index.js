const searchBar = document.getElementById("search_bar");
const sendCity = document.getElementById("send_city");

sendCity.addEventListener('click', async () => {
    const apiData = await getWeather(searchBar.value);

    if (apiData) {
        replaceInfo(apiData);
    }
});

async function getWeather(city) {
    if (!city) {
        alert("A city must be provided!");
        return;
    }

    const response = await fetch(`/city/${city}`);

    if (response.ok) {
        const data = await response.json();

        return data;
    }
    else{
        alert("We could not find this city...");
    }
}

function replaceInfo(apiData) {
    const temp = document.getElementById("temperature");
    const humidity = document.getElementById("humidity");
    const wind_speed = document.getElementById("wind_speed");

    temp.textContent = `${apiData.temperature} °C`;
    humidity.textContent = `${apiData.humidity} %`;
    wind_speed.textContent = `${apiData.wind} Km/h`;
}