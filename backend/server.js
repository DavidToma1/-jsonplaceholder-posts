const express = require("express");
const cors = require("cors");

const app = express();
const port = 3000;

app.use(cors());

app.get("/", (req, res) => {
	res.json({ status: "running" });
});
app.get("/posts", async (req, res) => {
	const response = await fetch("https://jsonplaceholder.typicode.com/posts");
	const posts = await response.json();

	res.json(posts);
});

app.listen(port, () => {
	console.log(`Your app is listening on port ${port}`);
});
