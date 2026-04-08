const http = require('http')
const server = http.createServer((req,res)=>{
   res.end("page renderd")   //call back function (if a function is create in function)
})
server.listen(8080,()=>{
    console.log('server running')
})