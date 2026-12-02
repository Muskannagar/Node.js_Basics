// const http=require('http')
import http from 'http';
import fs from 'fs';
const port =process.env.PORT || 3000;
const server=http.createServer((req,res)=>{
    res.statusCode=200;
    res.setHeader('Content-Type','text/html')
    console.log(req.url);
    if(req.url=='/'){
        res.statusCode=200;
        const data =fs.readFileSync('index.html')
        res.end(data.toString())
    }
    else if(req.url=='/muskan'){
        res.statusCode=200;
        
        res.end('<h1>this is the way aahaa aahaa</h1> <p>that was for you aaryaaa<3</p>')
    }
    else if(req.url=='/about'){
        res.statusCode=200;
        res.end('<h1>this is the way aahaa aahaa of about</h1> <p>that was for you aaryaaa<3</p>')

    }
    else{
       
        res.statusCode=404;
        res.end('<h1>Page Not found on this serverrr</h1>')
    }
})
server.listen(port ,()=>{
    console.log(`Server is listening on port ${port}`)
});