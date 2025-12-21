How to install application and all dependencies: code can be found @ https://github.com/ebliese-jpg/Weather-app-inst377-final-project.git

server side dependencies include: 
-express
-nodemon
-supabase 
-body-parser
all of these can be installed in the VS code terminal using "npm install ..."

How to run application on a server: 
The current deployed version can be found @ https://weather-app-inst377-final-project.vercel.app/

if user wants to host locally, they should download the code along with all dependencies and start the server with "npm start"

API's used for server application:
This web app uses four differnt API's

The home page uses https://weatherstack.com/ and https://open-meteo.com/ respectively.

the search page uses https://goweather.xyz/weather/ 

The about page uses a personal Supabase database. Im not gonna post that URL here because this is a public repository. If you want to know more about this APi, use the comment box on the about page to reach out. (*Your comment will automatically be Posted to the supabase database where only I can access it)

known bugs: 

This isnt technically a bug, but sometimes the API on the search page (https://github.com/robertoduessmann/weather-api.git) takes a while to load.

suggestions for future development:
edit search page code and API so that users can look up tempeture using something other than just the city (state, etc.)

Allow users to select what graphs they want to see on home page.


