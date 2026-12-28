const express = require("express");
const app = express();
app.use(express.json());

const posts = [];
const comments = {};
let nextId = 1;

// GET /posts - Get all posts
app.get("/posts", (req, res) => {
  res.json(posts);
});

// GET /posts/:id - Get a single post by ID
app.get("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
});

// POST /posts - Create a new post
app.post("/posts", (req, res) => {
  // receive a JSON payload like {"title": "...", "content": "..."}
  const post = {
    id: nextId++,
    title: req.body["title"] || req.body["name"],
    content: req.body["content"]
  };
  console.log(`Adding this new post ${JSON.stringify(post)}`);
  posts.push(post);
  comments[post.id] = [];
  console.log(`Posts: ${JSON.stringify(posts)}`);
  res.status(201).json(post);
});

// PUT /posts/:id - Update a post by ID
app.put("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  if (req.body["title"] !== undefined || req.body["name"] !== undefined) {
    post.title = req.body["title"] || req.body["name"];
  }
  if (req.body["content"] !== undefined) {
    post.content = req.body["content"];
  }

  res.json(post);
});

// DELETE /posts/:id - Delete a post by ID
app.delete("/posts/:id", (req, res) => {
  const id = Number(req.params.id);
  const index = posts.findIndex((p) => p.id === id);

  if (index === -1) {
    return res.status(404).json({ message: "Post not found" });
  }

  posts.splice(index, 1);
  delete comments[id];

  res.json({ message: "Post deleted" });
});

// GET /posts/:id/comments - Get all comments for a post
app.get("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(comments[id] || []);
});

// POST /posts/:id/comments - Add a comment to a post
app.post("/posts/:id/comments", (req, res) => {
  const id = Number(req.params.id);
  const post = posts.find((p) => p.id === id);

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  const newComment = {
    comment: req.body["comment"]
  };
  comments[id].push(newComment);

  res.status(201).json(newComment);
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});
