const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send(`
        <h1>Version 1</h1>
        <p>Initial deployment successful!</p>

        <h1>Version 2</h1>
        <p>Second deployment successful!</p>

        <h1>Version 3</h1>
        <p>Third deployment successful!</p>
    `);
});

app.listen(PORT, () => {
    console.log(`Container started — listening on port ${PORT}`);
});
