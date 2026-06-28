const express = require("express");
const app = express();
app.use(express.json());

const PORT = 3000;


// ----------------------
// Fake Database
// ----------------------
let users = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" },
];

// ----------------------
// ROUTES
// ----------------------

// Health check
app.get("/", (req, res) => {
  res.send("200")
});

// Get all users
app.get("/users", (req, res) => {
    res.send(users)
});

// Get user by id
app.get("/users/:id", (req, res) => {
  const id = Number(req.params.id)
  const user = users.find(user => user.id === id )
  res.send(user)
});

// Create user
app.post("/users", (req, res) => {
    if(req.body.id && req.body.name){
    const newUser =  {id: req.body.id, name: req.body.name};
    users.push(newUser);
    res.send(users);
    }
    return;
});

// Update user
app.put("/users/:id", (req, res) => {
    if(req.body.id && req.body.name){
      const usersId = Number(req.params.id)
      const user = users.find(user => user.id === usersId )
      user.id = req.body.id;
      user.name = req.body.name;
      res.send(users)
    }
});

// Delete user
app.delete("/users/:id", (req, res) => {
      if(req.body.id){
      const usersId = Number(req.params.id)
      users = users.filter(user => user.id !== usersId)
      res.send(users)
    }
});

// ----------------------
app.listen(PORT, () =>{
  console.log(`listeting on port ${PORT}`)
})