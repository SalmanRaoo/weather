let API_KEY = '6f7f3a8cef25faa2a44616c67611c4ed';


const cityInput = document.querySelector('#cityInput');
const suggestionsBox = document.querySelector('#citySuggestions');
const weatherResult = document.querySelector('#weatherResult');

cityInput.addEventListener('input', () => {
    const query = cityInput.value.trim();
    if (query.length < 3) {
        suggestionsBox.innerHTML = '';
        suggestionsBox.style.display = 'none';
        return;
    }
    
    fetch(`https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`)
        .then(res => res.json())
        .then(data => {
            suggestionsBox.innerHTML = '';
            if (data.length === 0) {
                suggestionsBox.style.display = 'none';
                return;
            }
            data.forEach(city => {
                const option = document.createElement('div');
                option.className = 'suggestion';
                option.textContent = `${city.name}, ${city.country}`;
                option.addEventListener('click', () => {
                    cityInput.value = city.name;
                    suggestionsBox.style.display = 'none';
                    getWeather(city.name);
                });
                suggestionsBox.appendChild(option);
            });
            suggestionsBox.style.display = 'block';
        })
        .catch(() => {
            suggestionsBox.innerHTML = '';
            suggestionsBox.style.display = 'none';
        });
});

    const btn = document.querySelector('button');
    btn.addEventListener('click', ()=>{
        suggestionsBox.style.display = 'none';

    });


function getWeather(){
    const city = document.querySelector('#cityInput').value.trim()

    if (!city)  return;
    fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`)
    .then(response => response.json())
    .then(data => {
        if(data.cod !== 200){
            alert('City not found');
            return;
        }

        document.querySelector('#cityName').textContent = data.name;
        document.querySelector('#temperature').textContent =   `Temperature: ${data.main.temp} °C`;
        document.querySelector('#condition').textCotant =    `Condition: ${data.weather[0].description}`;
        document.querySelector('#weatherIcon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        document.querySelector('#weatherResult').classList.remove('hidden');

    })
    .catch(() =>{
        alert('Error fetching weather data'); 
    });

}