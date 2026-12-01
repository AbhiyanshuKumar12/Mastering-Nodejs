const { error, log } = require("console");
const fs = require("fs");


// sync always return something
// fs.writeFileSync("./test.text","hey there");


// async always expect call back funtions
// fs.writeFile("./test.text","hey there this is async",(error)=>{});


// const res = fs.readFileSync("./contact.txt","utf-8");
// console.log(res);


// In Node.js, blocking operations pause JavaScript execution until a task finishes, whereas non-blocking operations delegate tasks to the background so the main thread can keep running.
// Because Node.js runs JavaScript on a single thread, understanding this difference is the key to building fast, scalable applications.

// Quick Comparison


// Feature	                                    Blocking (Synchronous)	Non-Blocking (Asynchronous)
// Execution Flow	Stops and waits for the current task to complete before moving to the next line.	Starts the task and immediately moves to the next line without waiting.
// Concurrency	Handles one request at a time; other users must wait.	Handles thousands of concurrent requests simultaneously.
// Method Naming	Usually ends with Sync (e.g., fs.readFileSync()).	Standard names without Sync (e.g., fs.readFile()).


// const res = fs.readFile("./contact.txt","utf-8",(err,res)=>{
//     if(err){
//         console.log("Error",err);
        
//     }else{
//         console.log(res);
        
//     }
// });


// appending
fs.appendFileSync("test.text","this is abhiyanshu who is getting appended \n");

