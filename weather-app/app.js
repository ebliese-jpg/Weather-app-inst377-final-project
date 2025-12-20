const express = require('express');
const bodyParser = require('body-parser');
const supaBaseClient = require('@supabase/supabase-js');
const dotenv = require('dotenv');

const app = express();
const port = 3000;

dotenv.config();

app.use(bodyParser.json());
app.use(express.static(__dirname + '/public'));

//Initialize Supabase Client
const supabaseURL = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_KEY;
const supabase = supaBaseClient.createClient(supabaseURL, supabaseKey);

app.get('/', (req, res) => {
    res.sendFile('public/about.html', {root: __dirname});
});


app.get('/notes', async (req, res) => {
    console.log('Attempting to get user notes');

    const {data, error} = await supabase.from('usernotes').select();

    if(error) {
        console.log(`Error: ${error}`)
        res.statusCode = 500;
        res.send(error);
        return;
    } else {
        res.send(data);
    }
});

app.use(express.static(__dirname + '/public'));


app.get('/', (req, res) => {
    res.sendFile('public/testpage.html', {root: __dirname});
});


app.post('/usernotes', async (req, res) => {
    console.log('Adding comments');
    console.log('Request:', req.body);

    const name = req.body.name;
    const comment = req.body.comment;

    const {data, error} = await supabase.from('usernotes').insert({
        name : name,
        comment: comment
    })
    .select();
    if(error) {
        console.log(`Error: ${error}`)
        res.statusCode = 500;
        res.send(error);
        return;
    } else {
        res.send(data);
    }

    res.header('Content-type', 'application/json');
    res.send(req.body);
});

app.post('/', (req, res) => {
    console.log('Hitting API'); //shows up in terminal
    res.header('Content-type', 'application/json');
    const output = {
        output: 'hello',
    };
    res.send(JSON.stringify(output));
});

app.listen(port, () =>{
   console.log(`express app listening on port: ${port}`) 
});