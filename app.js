const express = require('express');

const app = express();

const PORT = 3000;

app.get('/', (req, res) => {
    res.send(`
        <h1>DevOps Todo App</h1>
        <ul>
            <li>Setup AWS EC2</li>
            <li>Install Docker</li>
            <li>Configure Jenkins</li>
            <li>Build CI/CD Pipeline</li>
        </ul>
    `);
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
