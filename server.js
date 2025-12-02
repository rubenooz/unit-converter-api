const express = require('express');
const app = express();
const port = 3235;

app.use(express.json());

app.get('/convert/celsius-to-fahrenheit', (req, res) => {
  const celsius = parseFloat(req.query.celsius);
  if (isNaN(celsius)) {
    return res.status(400).json({ error: 'Invalid' });
  }
  const fahrenheit = (celsius * 9/5) + 32;
  res.json({ celsius, fahrenheit });
});

app.get('/convert/fahrenheit-to-celsius', (req, res) => {
  const fahrenheit = parseFloat(req.query.fahrenheit);
  if (isNaN(fahrenheit)) {
    return res.status(400).json({ error: 'Invalid' });
  }
  const celsius = (fahrenheit - 32) * 5/9;
  res.json({ fahrenheit, celsius });
});

app.get('/convert/miles-to-km', (req, res) => {
  const miles = parseFloat(req.query.miles);
  if (isNaN(miles)) {
    return res.status(400).json({ error: 'Invalid' });
  }
  const km = miles * 1.60934;
  res.json({ miles, km });
});

app.get('/convert/km-to-miles', (req, res) => {
  const km = parseFloat(req.query.km);
  if (isNaN(km)) {
    return res.status(400).json({ error: 'Invalid' });
  }
  const miles = km / 1.60934;
  res.json({ km, miles });
});

app.listen(port, () => {
  console.log(`App: ${process.env.PORT}  http://localhost:${port}`);
});
