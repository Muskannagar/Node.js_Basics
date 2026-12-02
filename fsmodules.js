const fs= require('fs');
// fs.readFile('file.txt','utf-8',(err,data)=>{
//     console.log(err,data)
// })
const a =fs.readFileSync('file.txt')
console.log(a.toString())
console.log("Finished reading file")

// fs.writeFile('file2.txt',"this is a data ",()=>{
//     console.log("Written in file")
// })
b= fs.writeFileSync('file2.txt','this is data by write file sync')
console.log(b)
console.log("Finished writting in file")