/*get user location*/
function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition, handleError, {
            enableHighAccuracy: true, 
            timeout: 10000,           
            maximumAge: 0           
        });
    } else {
        alert("Geolocation is not supported by this browser.");
    }
}

function showPosition(position) {
    const latitude = position.coords.latitude.toFixed(2);
    const longitude = position.coords.longitude.toFixed(2);
    
    console.log(`Latitude: ${latitude}, Longitude: ${longitude}`);
    
    document.getElementById('lat-lon').innerHTML = "lat: " + latitude +" " + "lon: " + longitude;
    loadCurrentWeater(latitude, longitude);
    populateTempChart(latitude, longitude);
    populateDailyTempChart(latitude, longitude);

}   

function handleError(error) {
    switch(error.code) {
        case error.PERMISSION_DENIED:
            alert("User denied the request for Geolocation.");
            break;
        case error.POSITION_UNAVAILABLE:
            alert("Location information is unavailable.");
            break;
        case error.TIMEOUT:
            alert("The request to get user location timed out.");
            break;
        case error.UNKNOWN_ERROR:
            alert("An unknown error occurred.");
            break;
    }
}


async function loadCurrentWeater(latitude, longitude) {
    const response  = await fetch(`https://api.weatherstack.com/current?access_key=cbba530209215a042d110585dccede33&query=${latitude},${longitude}&units=f`);

    const tempData = await response.json();
    console.log(tempData);

    document.getElementById('place-name').innerHTML = tempData.location.name + ',' + ' ' + tempData.location.region;
    
    document.getElementById('current-temp').innerHTML = "Current Temp: " + tempData.current.temperature + ' Fahrenheit';
    document.getElementById('weather-des').innerHTML = tempData.current.weather_descriptions;
    document.getElementById('feels-like').innerHTML= "Feels like: " + tempData.current.feelslike + '	°F';
    document.getElementById('time-recorded').innerHTML = "wind Speed: " + tempData.current.wind_speed + 'km/h';
    document.getElementById('humidity').innerHTML = "Humidity: " + tempData.current.humidity + "%";
    document.getElementById('percip').innerHTML = "Precipitation: " + tempData.current.precip + "MM";

    const iconUrl = tempData.current.weather_icons;
    const weatherIcon = document.getElementById('weather-icon');
    weatherIcon.src = iconUrl; 
}   

async function hourlyData4Chart(latitude, longitude) {
    const output = await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&hourly=temperature_2m&temperature_unit=fahrenheit`);
    const tmpInfo = await output.json();
    return tmpInfo.hourly;

  
}

async function populateTempChart(latitude, longitude) {
    
    const hourTmpData = await hourlyData4Chart(latitude, longitude);
    const chartTime = hourTmpData.time
    .slice(0, 24)
    .map(time => 
        new Date(time).toLocaleTimeString([], {
            hour: 'numeric',
            minute: '2-digit',
            hour12: true
    }));
    const chartTmp = hourTmpData.temperature_2m.slice(0, 24);


    const hourlyTmpGraph = document.getElementById('hourlyTempChart');
    
    new Chart(hourlyTmpGraph, {
        type: 'bar',
        data: {
            labels: chartTime,
            datasets: [
                {
                    label: 'Temperature (°F)',
                    data: chartTmp,
                    borderWidth: 2,
                    tension: 0.3
                },
            ],
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                x: {
                    title: {
                        display: true,
                        text: 'Time (hours)'
                    }
                },
                y: {
                    title: {
                        display: true,
                        text: 'Temperature (°F)'
                    }

                }

            }
        }
    });

}

async function getDailyTempData(latitude, longitude) {
    const results = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&daily=temperature_2m_max,temperature_2m_min&timezone=auto&temperature_unit=fahrenheit`);

    const maxMinData = await results.json();
    return maxMinData.daily;
}

async function populateDailyTempChart(latitude, longitude) {
    const dailyData = await getDailyTempData(latitude, longitude);

    const timeLabels = dailyData.time.map(date =>
        new Date(date).toLocaleDateString([], {
            
            month: 'short',
            day: 'numeric'
        })
    );
        

    const maxTemp = dailyData.temperature_2m_max;
    const minTemp = dailyData.temperature_2m_min;

    const tempMaxMinChart = document.getElementById('dailyTempChart');

    new Chart(tempMaxMinChart, {
        type: 'line',
        data: {
            labels: timeLabels,
            datasets: [
                {
                    label: 'Daily High (°F)',
                    data: maxTemp,
                    borderWidth: 2,
                    tension: 0.3
                },
                {
                    label: 'Daily Low (°F)',
                    data: minTemp,
                    borderWidth: 2,
                    tension: 0.3
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            scales: {
                y: {
                    title: {
                        display: true,
                        text: 'Temperature (°F)'
                    }
                },
                x: {
                    title: {
                        display: false,
                        text: 'Day'
                    }
                }
            }
        }
    });
}


window.onload = getLocation;