const express = require('express')
const bcrypt = require('bcrypt')

const app = express()
app.set("view engine", "ejs")
app.use(express.urlencoded({extended:true}))



const users=[];



app.get('/',(req,res)=>{
    res.send("hellow server")
})

app.get('/signup',(req,res)=>{
    res.render("signup")
})

app.get('/login',(req,res)=>{
    res.render("login")
})

app.post("/login", async (req, res) => {

    const { username, password } = req.body;

    const user = users.find((user) => {
        return user.username === username;
    });

    if (!user) {
        return res.send("User not found");
    }

    const isMatch = await bcrypt.compare(
        password,
        user.password
    );

    if (!isMatch) {
        return res.send("Wrong password");
    }

    res.send("Login successful");
});




app.post('/signup',async (req,res)=>{
    const {username,password} = req.body
    const existingUsers = users.find((user)=>{
   return  user.username === username
})


if(existingUsers){
    return res.send("user already signin")
}

const hashPass = await bcrypt.hash(password,10)

users.push({
    username:username,
    password:hashPass
})
console.log(users)
res.send("signup succesfull ")

})


app.listen(1012,()=>{
    console.log("server is running....")
})