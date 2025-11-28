const db=require('../config/db');

const getAllposts=(req,res)=>{
    const query="select * from transactions";

    db.query(query,(err,results)=>{
        if(err){
            console.log('error fetching transactions',err);
        }
        else{
            res.json(results);
        }
    })
}
module.exports={
    getAllposts
}