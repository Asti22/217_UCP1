const express = require('express');
const app = express();
const db = require('./models');
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.listen(PORT, () => {
  console.log(`Server started on port 3000`);
})

db.sequelize.sync()
.then((result) => {
    app.listen(3000, () => {
        console.log('Server started');
    })
})
.catch((err) => {
    console.log(err);
})

app.post('/films', async (req, res) => {
    try {
        const film = await db.Film.create({
            title: req.body.title,
            description: req.body.description,
            releaseYear: req.body.releaseYear,

        });
        res.status(201).json(film);
    } catch (error) {
        res.status(500).json({ error: 'Failed to create film' });
    }
});

app.get('/films', async (req, res) => {
    try {
        const films = await db.Film.findAll();
        res.status(200).json(films);
    } catch (error) {
        res.status(500).json({ error: 'Failed to retrieve films' });
    }
});



