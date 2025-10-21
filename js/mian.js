let nameCtie = document.getElementById("inputSearch");
let btnSearch = document.getElementById("btnsearch");
console.log(btnSearch);
btnSearch.addEventListener("click", () => {
  console.log(nameCtie.value);
  if (nameCtie.value == "") {
    document.getElementById("weatherData").innerHTML = "Enter name cite";
  } else if (nameCtie.value != "") {
    (async function api() {
      let url =
        await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${nameCtie.value.trim()}&appid=644c340b2d36cdf7a0103fe472d1ed88&units=metric
    `);
      let weather = await url.json();
      try {
        data = `
    <div class='row'>
    
    <h2 class='citeName'>${weather.name}</h2>
    <p class='citeMain'>${weather.weather[0].main}</p>
    <p class='citeDis'>${weather.weather[0].description}</p>
    <span><img class='citeImg 'src='https://openweathermap.org/img/wn/${weather.weather[0].icon}.png'> </span>
    <h2 class='citeTemp'>${weather.main.temp} <span>cº</span></h2>
    
    <!--mix trmp -->
    
    <div class='col-6 border-end my-4'>
    <p>min</p>
    <p class='citeTempMin'>${weather.main.temp_min} <span>cº</span></p>
    </div>
    
    <!--max trmp -->
    
    <div class='col-6 my-4'>
    <p>max </p>
    <p class='citeTempMax'>${weather.main.temp_max} <span>cº</span></p>
    </div>
    
    </div>
    `;
        document.getElementById("weatherData").innerHTML = data;
      } catch {
        document.getElementById("weatherData").innerHTML = "this is not ctiy";
      }
    })();
  }
});
