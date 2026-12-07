



const apiKey = "be5a2503b2842495467dfd1af494c8bb";
const apiURL= "https://api.openweathermap.org/data/2.5/weather?units=imperial&q=";
const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    const response = await fetch(apiURL + city +`&appid=${apiKey}`);
    var data = await response.json();

    console.log(data);     

    document.querySelector(".city").innerHTML = data.name;
    document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°F";
    document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
    document.querySelector(".wind").innerHTML = data.wind.speed + " mph";

    weatherIcon.src = "https://openweathermap.org/payload/api/media/file/"+data.weather[0].icon + ".png";

    document.querySelector(".weather").style.display = "block";
}

searchBtn.addEventListener("click", ()=>{
    checkWeather(searchBox.value);
} );


