const express = require('express'), app = express();
const nedb = require('nedb-promises'), db = nedb.create("db.json1");

app.use(express.static('public'));
app.use(express.json());

app.post('/insert', async (req, res) => {
    const newDoc = req.body;
    const insertDoc = await db.insert(newDoc);
    res.json(insertDoc);
});

app.post('/search', async (req, res) => {
    const query = req.body;
    const resultTxt = await db.find(query);
    res.json(resultTxt);
});

app.listen(3000, () => console.log('Server running on http://localhost:3000'));