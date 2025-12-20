/* annyang setup */

if (annyang) {
    const commands = {
        'hello': () => { alert('Hello world!'); },
        'Look up :city' : (city) => {
            document.getElementById('userInput').value = city;
            populateTable();
        }
        };
        annyang.addCommands(commands);
    }

function startAnnyang() {
    annyang.start();
}

function stopAnnyang()  {
    annyang.abort();
}






function getUserInput() {
    
    return document.getElementById('userInput').value.trim();
}

function capitalizecapitalizeFirstLetter(string) {
    const firstLetter = string.charAt(0).toUpperCase();

    const restOfString = string.slice(1);

    return firstLetter + restOfString;
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9/5) + 32;
}

async function populateTable() {
    event.preventDefault();
    document.getElementById('loadingMessage').style.display = 'block';
    const city = getUserInput();
    capitalizedCity = capitalizecapitalizeFirstLetter(city)
    console.log(capitalizedCity);

    const cityTempData = await fetch(`https://goweather.xyz/weather/${city}`)
    .then((results) => results.json());
    console.log(cityTempData);

    const resultsTable = document.getElementById('searchResults');

    const tablerow = document.createElement('tr');
    const cityName = document.createElement('td');
    const cityTemp = document.createElement('td');
    const cityDes = document.createElement('td');

    const tempC = parseInt(cityTempData.temperature);
    const tempF = celsiusToFahrenheit(tempC).toFixed(1);

    cityName.innerHTML = capitalizedCity;
    cityTemp.innerHTML = `${tempF} °F`;
    cityDes.innerHTML = cityTempData.description;

    tablerow.appendChild(cityName);
    tablerow.appendChild(cityTemp);
    tablerow.appendChild(cityDes);

    resultsTable.append(tablerow);
    document.getElementById('loadingMessage').style.display = 'none';
    document.getElementById('searchResults').style.display = 'block';

}