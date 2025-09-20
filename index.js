const express = require('express')
const jwt = require('jsonwebtoken')
const jwtPassword = "123456"

const app = express()
app.use(express.json())

const ALL_USERS = [
    {
        username: "tom@gmail.com",
        password: "123",
        name: "tom"
    },
    {
        username: "jerry@gmail.com",
        password: "123321",
        name: "jerry"
    },
    {
        username: "bikash@gmail.com",
        password: "123456",
        name: "bikash"
    }
];

function userExists(username, password){
    let flag = false
    for(let i = 0;i < ALL_USERS.length;i++){
        if(ALL_USERS[i].username == username && ALL_USERS[i].password == password){
            flag = true;
        }
    }
    return flag;
}

app.post("/singin", function(req, res){
    const username = req.body.username;
    const password = req.body.password;

    if(!userExists(username, password)){
        return res.status(403).json({
            msg : "User does not Exist in DataBase"
        })
    }

    var token = jwt.sign({username : username}, jwtPassword)
    return res.json({
        token,
    })

})


app.get("/signin", function(req, res){
    const token = req.headers.authorization;  
    const decoded = jwt.verify(token, jwtPassword);
    const username = decoded.username;
   
    res.json({
        value : ALL_USERS.filter(function(value){
            if(value.username == username){
                return false
            }else{
                return true;
            }
        })
    })
})


app.listen(4000);