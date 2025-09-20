let btn = document.getElementById('getWeatherBtn');
let getWeather = async () => {
    btn.textContent = 'Loading...'
    let city = document.getElementById('cityInput').value
    let apiKey = "a1064b880316cd1d72a6bf830fc554dd"
    const url =`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;
    if(city === '') {
        document.getElementById('error').innerHTML = `<h3 style = "color: red;">Please enter a city name.</h3>`;
        btn.textContent = 'Get Weather'
    }
    else {
        setTimeout(async () => {
            
            let response = await fetch(url);
        if(response.status == 200) {
        let data = await response.json();
        console.log(data)
        document.getElementsByClassName('weatherIcon')[0].innerHTML = `<img style="width: 150px; height: 100px;" src="https://openweathermap.org/img/wn/${data.weather[0].icon}.png" alt="${data.weather[0].description}">`;
        document.getElementById('description').innerHTML = `<h3 style = "font-size: 32px;">${data.weather[0].description}</h3>`;
        document.getElementById('temperature').innerHTML = `<h1 style = "font-size: 68px;"> ${data.main.temp} °C</h1>`;
        document.getElementById('humidity').innerHTML = `<h4>Humidity: ${data.main.humidity} %</h4>`;
        document.getElementById('windSpeed').innerHTML = `<h4>Wind Speed: ${data.wind.speed} m/s</h4>`;
        document.getElementById('sunrise').innerHTML = `<h4>Sunrise: ${new Date(data.sys.sunrise * 1000).toLocaleTimeString()}</h4>`;
        document.getElementById('location').innerHTML = `<h2>${data.name}, ${data.sys.country}</h2>`;
        document.getElementById('pressure').innerHTML = `<h4>Pressure: ${data.main.pressure} hPa</h4>`;
        document.getElementById('temp').innerHTML = `<h4>Temperature : ${data.main.temp} °C</h4>`;
        btn.textContent = 'Get Weather'
        document.getElementById('error').innerHTML = ``;
    }
            else {
        document.getElementById('error').innerHTML = `<h3 style = "color: red;">City Not Found. Please try again.</h3>`;
        document.getElementById('weatherIcon').innerHTML = ``;
        document.getElementById('description').innerHTML = ``;
        document.getElementById('temperature').innerHTML = ``;
        document.getElementById('humidity').innerHTML = ``;
        document.getElementById('windSpeed').innerHTML = ``;
        document.getElementById('sunrise').innerHTML = ``;
        document.getElementById('location').innerHTML = ``;
        document.getElementById('pressure').innerHTML = ``;
        document.getElementById('temp').innerHTML = ``;
        btn.textContent = 'Get Weather'
    }
        },1000)
}
document.getElementById('cityInput').value = ''
} 