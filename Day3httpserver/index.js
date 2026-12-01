const { log, error } = require("console");
const http = require("http")
const fs = require("fs")

const server = http.createServer((req,res)=>{
    const log = `${Date.now()}: ${req.url} New request recieved\n`
    fs.appendFile("./log.txt",log,(error,data)=>{
        res.end("hello from the server again this is from log side");
    })
    console.log("server is running");
    console.log(req.headers);
    
    res.end("hello this is abhi from server side");
});

server.listen(8000,()=>console.log("server started"))