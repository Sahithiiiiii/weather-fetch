
const cityInput = document.getElementById("input-text");
const searchBtn = document.getElementById("searchbtn");
const cityName=document.getElementById("place-ele")
const temperaturech=document.getElementById("temperature-ele")
const humidity=document.getElementById("humidity-ele")
const windspeed=document.getElementById("windspeed-ele")
const feelsLike = document.getElementById("feels-ele");
function geolocation()
{
    navigator.geolocation.getCurrentPosition(success,error);
}
async function success(position)
{
    const latitude=position.coords.latitude;
    const longitude=position.coords.longitude;
    cityName.textContent = "Current Location";
    getweather(latitude,longitude)
}
function error(){
    alert("Location access denied");
}
geolocation();
async function getweather(latitude,longitude)
{
    const url =
`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,wind_speed_10m,apparent_temperature`;
    const response=await fetch(url);
    const data=await response.json();
    console.log(data.current);
    temperaturech.textContent=data.current.temperature_2m + "°C";
    humidity.textContent=data.current.relative_humidity_2m;
    windspeed.textContent=data.current.wind_speed_10m;
    feelsLike.textContent =data.current.apparent_temperature ?? "--";

}
searchBtn.addEventListener("click", async function(){
    const city=cityInput.value;
    const geoUrl =`https://geocoding-api.open-meteo.com/v1/search?name=${city}`;
    const georesponse=await fetch(geoUrl);
    const geodata=await georesponse.json();
    if(!geodata.results){
    alert("City not found");
    return;
    }
    const latitude=geodata.results[0].latitude;
    const longitude=geodata.results[0].longitude;
    cityName.textContent = city;
    getweather(latitude,longitude);
});
