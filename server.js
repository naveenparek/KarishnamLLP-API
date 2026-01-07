import experss from 'express';

const app = experss();

app.get('/', (req, res) => {
  res.send('Hello World!');
});


app.listen(3000);