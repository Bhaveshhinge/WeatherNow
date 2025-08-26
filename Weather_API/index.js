
let weather_cityEl = document.querySelector(".weather_city");
let weather_date_timeEl = document.querySelector(".weather_date_time");
let weather_forecastEL=document.querySelector(".weather_forecast");
let weather_iconEl=document.querySelector(".weather_icon");
let weather_minEl=document.querySelector(".weather_min");
let weather_maxEl=document.querySelector(".weather_max");
let weather_feelsLikeEl=document.querySelector(".weather_feelsLike");
let weather_humidityEl=document.querySelector(".weather_humidity");
let weather_windEl=document.querySelector(".weather_wind")
let weather_pressureEl=document.querySelector(".weather_pressure");

// to get the actual country name

const regionNamesInEnglish = (countery) => new Intl.DisplayNames(["en"], { type: "region" }).of(countery);

// to get the date and time

const formattedDate = (date)=>{

  let dt = date;
const curDate = new Date(dt * 1000); // Convert seconds to milliseconds

const options = {
  weekday: "long",
  year: "numeric",
  month: "long",
  day: "numeric",
  hour: "numeric",
  minute: "numeric",
  //   second: "numeric",
};

const formatter = new Intl.DateTimeFormat("en-US", options);
// // console.log(formatter);
return formatter.format(curDate);
// console.log(formattedDate);

}



// search functionality
let weather_searchEl=document.querySelector(".weather_search");
let city_nameEl=document.querySelector(".city_name");

const getcityfromuser = (e)=>{
  e.preventDefault();
  // console.log("hello")
  city = city_nameEl.value;

  getWeatherData();

  city_nameEl.value="";
}


weather_searchEl.addEventListener("submit",getcityfromuser);

//define the getWeather function here

let city = "nagpur";

const getWeatherData = async () => {
  const weatherUrl = `https://api.openweathermap.org/data/2.5/weather?q=${city}&APPID=43af094903d124cd9ccd1d75bb9120be`;

 try {
   const responce = await fetch(weatherUrl);

  const data = await responce.json();

  console.log(data);

  const { main, name, weather, wind, sys, dt } = data;

  weather_cityEl.innerText = `${name}, ${regionNamesInEnglish(sys.country)} `;

  weather_date_timeEl.innerText = `${formattedDate(dt)}`;

  weather_forecastEL.innerText=`${weather[0].main}`;

  weather_iconEl.innerHTML=`<img src="http://openweathermap.org/img/wn/${weather[0].icon}@4x.png">`;

  weather_minEl.innerHTML=`Min: ${main.temp_min.toFixed()}&#176`;

  weather_maxEl.innerHTML=`Max: ${main.temp_max.toFixed()}&#176`;

  weather_feelsLikeEl.innerHTML=`${main.feels_like.toFixed()}&#176`;

  weather_humidityEl.innerHTML=`${main.humidity}%`;

  weather_windEl.innerText=`${wind.speed}m/s`;

  weather_pressureEl.innerHTML=`${main.pressure}hPa`;
 } catch (error) {
  console.log(error)
  alert(`The city You want to find does not Valid....! \n Please check the spelling of City...`);
 }

  


};

document.body.addEventListener("load", getWeatherData());
