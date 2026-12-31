const bodyParser = require('body-parser')
const express = require('express');
const app = express();
const port = 3000;

app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded())

const data = require("./data.json")

app.get('/', (req, res) => {
  res.render('../views/home.ejs', {listData: data});
});

app.get('/add', (req, res) => {
  res.render('../views/adding.ejs')
})

app.post('/save', (req, res) => {
  data.push({
    name: req.body.name,
    height: req.body.height,
    weight: req.body.weight,
    birthdate: req.body.birthdate,
    married: req.body.isMarried
  })
  res.redirect('/')
})

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});

