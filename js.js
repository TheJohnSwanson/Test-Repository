const express = require('express');
const path = require('path');

const app = express();
const PORT = 2026;

console.log('__dirname:', __dirname);
console.log('public path:', path.join(__dirname, 'public'));

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
app.use('/node_modules', express.static(path.join(__dirname, 'node_modules')));

app.get('/', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.get('/api/message', (req, res)=>{
    res.json({message: "Money doesn't change you. It just reveals who you are when you no longer have to be nice -Some wise guy"})
})

app.get('/api/stuff', (req, res) => {
    const items = [
        { id: 1, name: 'Pencil' },
        { id: 2, name: 'Key' },
        { id: 3, name: 'Cup' }
    ];
    res.json(items);
});

app.listen(PORT, () => {
    console.log('Server running on http://localhost:' + PORT);
});
