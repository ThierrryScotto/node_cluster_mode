const express = require("express");
const cluster = require("cluster");
const os      = require("os")

// check is the process is master
if (cluster.isMaster) {
    // get the number of available CPU cores
    const CPUs = os.cpus().length;

    // fork worker processes for each available CPU core 
    for(let i = 0; i < CPUs; i++) { 
        cluster.fork();
    }

    console.log("Number of CPUs available: ", CPUs);

    cluster.on("online", (worker, code, signal) => { 
        console.log(`worker ${worker.process.pid} is online`); 
    }); 
} else {
    const app = express();

    // if the process is a worker process, listen for requests
    app.get('/heavytask', (req, res) => {
        let counter = 0;

        while(counter < 9000000000) {
            counter++;
        }

        process.send(`Heavy request ${process.pid}`)
        res.end(`${counter} interaction request completed`);
    })

    app.get("/lighttask", (req, res) =>{ 
        // Log the core that will execute this request 
        process.send(`Light request ${process.pid}`) 
        res.send("A simple HTTP request") 
    }) 

    app.listen(3000, () => { 
        console.log(`worker process ${process.pid} is listening on port 3000`); 
    }); 
}