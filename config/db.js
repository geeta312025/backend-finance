const mysql=require('mysql2');

const db=mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'root',
    database:'financial'
})

db.connect((err)=>{
    if(err){
        console.log("Error connecting database",err);

    }
    else{
       console.log("Database connected successfully!");
  }
})
module.exports=db;






