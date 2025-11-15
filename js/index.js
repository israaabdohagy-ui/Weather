const apiKey = "e3819bfed84e488084fba4c8ac122d36";
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const currentWeather = document.getElementById('currentWeather');
const cityName = document.getElementById('cityName');
const currentIcon = document.getElementById('currentIcon');
const currentTemp = document.getElementById('currentTemp');
const currentCondition = document.getElementById('currentCondition');
const currentMinMax = document.getElementById('currentMinMax');
const forecastContainer = document.getElementById('forecastContainer');

searchBtn.addEventListener('click', () => {
    if(cityInput.value.trim() !== ''){
        getWeather(cityInput.value.trim());
        cityInput.value = '';
    }
});

cityInput.addEventListener('keydown', (e) => {
    if(e.key === 'Enter' && cityInput.value.trim() !== ''){
        getWeather(cityInput.value.trim());
        cityInput.value = '';
    }
});

async function getWeather(city) {
    try {
        // Current Weather
        const currentResp = await fetch(`https://api.weatherbit.io/v2.0/current?city=${city}&key=${apiKey}&units=M`);
        const currentData = await currentResp.json();

        if(!currentData.data) throw "City not found";

        const data = currentData.data[0];
        currentWeather.classList.remove('d-none');
        cityName.textContent = `${data.city_name}, ${data.country_code}`;
        currentTemp.textContent = `${data.temp.toFixed(1)}°C`;
        currentCondition.textContent = data.weather.description;
        currentMinMax.textContent = `Feels like: ${data.app_temp.toFixed(1)}°C`;
        currentIcon.src = `https://www.weatherbit.io/static/img/icons/${data.weather.icon}.png`;

        // Forecast
        const forecastResp = await fetch(`https://api.weatherbit.io/v2.0/forecast/daily?city=${city}&key=${apiKey}&days=5&units=M`);
        const forecastData = await forecastResp.json();
        displayForecast(forecastData.data);

    } catch(err) {
        alert("City not found or API error.");
        console.error(err);
    }
}

function displayForecast(days) {
    forecastContainer.innerHTML = '';
    days.forEach(day => {
        const col = document.createElement('div');
        col.className = 'col-12 col-sm-6 col-md-4 col-lg-2 mb-3';
        col.innerHTML = `
            <div class="card forecast-card text-center p-3 shadow-sm">
                <h5>${day.datetime}</h5>
                <img src="https://www.weatherbit.io/static/img/icons/${day.weather.icon}.png" alt="icon" style="width:50px;">
                <p class="mb-1">${day.weather.description}</p>
                <p class="mb-0"><strong>${day.min_temp.toFixed(1)}°C</strong> / ${day.max_temp.toFixed(1)}°C</p>
            </div>
        `;
        forecastContainer.appendChild(col);
    });
}
