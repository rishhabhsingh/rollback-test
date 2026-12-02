const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Version 1</h1>
        <p>Initial deployment successful!</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Container started — listening on port ${PORT}`);
});
