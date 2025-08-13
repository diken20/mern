const express = require('express')
const cors = require('cors')
const cookieParser = require('cookie-parser')
require('dotenv').config()
const connectDB = require('./config/db')
const router = require('./routes')
const bodyParser = require("body-parser");
const https = require("https");


const app = express()
app.use(cors({
    origin : process.env.FRONTEND_URL,
    credentials : true
}))
app.use(express.json())
app.use(cookieParser())
app.use(bodyParser.json());
app.use("/api",router)
app.post("/khalti",async(req,res)=>{
    console.log(req.body)
    req.body["customer_info"] = {
        name: "diken",
      };
      const data = JSON.stringify(req.body);
      console.log(data, req.user);
    
      const options = {
        hostname: "a.khalti.com",
        port: 443,
        path: "/api/v2/epayment/initiate/",
        method: "POST",
        headers: {
          Authorization: "Key live_secret_key_68791341fdd94846a146f0457ff7b455",
          "Content-Type": "application/json",
          "Content-Length": data.length,
        },
      };
    
      const proxyReq = https.request(options, (proxyRes) => {
        let body = "";
    
        proxyRes.on("data", (chunk) => {
          body += chunk;
        });
    
        proxyRes.on("end", () => {
          try {
            const jsonResponse = JSON.parse(body);
            res.json(jsonResponse);
          } catch (e) {
            res.status(500).json({
              error: "Failed to parse response from Khalti API",
              details: e,
            });
          }
        });
      });
    
      proxyReq.on("error", (e) => {
        res.status(500).json({ error: "Problem with request", details: e.message });
      });
    
      // Write data to request body
      proxyReq.write(data);
      proxyReq.end();
})

const PORT = 8080 || process.env.PORT


connectDB().then(()=>{
    app.listen(PORT,()=>{
        console.log("connnect to DB")
        console.log("Server is running "+PORT)
    })
})
