const db=require('../config/db');

exports.getAlluser=(req,res)=>{
    const query="select * from transactions";

    db.query(query,(err,results)=>{
        if(err){
            console.log('Error fetching transactions:',err);
        }else{
            res.json(results);
        }
    });
};

//Id
exports.getAlluserbyId=(req,res)=>{
    const t_id =req.params.id;
    const query="select * from transactions where t_id=?";

    db.query(query,[t_id],(err,results)=>{
        if(err){
            console.log('Error fetching user by t_ID:',err);
        }else{
            res.json(results);
        }
    });
};


//Insert
exports.insertUser = (req, res) => {
    const {purpose,category} = req.body;

    const query = "INSERT INTO transactions (purpose,category) VALUES (?,?)";

    db.query(query, [purpose,category], (err, results) => {
        if (err) {
            console.log("Error inserting user:", err);
           
        } else {
            res.json({message: "User inserted successfully",id: results.insertId});
            
        }
    });
};

//Update
exports.updateUser=(req,res)=>{
    const t_id=req.params.id;
    const{purpose,category}=req.body;

const query = "UPDATE transactions SET purpose = ?, category = ? WHERE t_id = ?";


    db.query(query,[purpose,category,t_id],(err, results) =>{
        if(err){
            console.log('Error updating user:',err);
        }else{
            res.json({message:'user updated sucessfully'});
        }

    });
};

//Delete
exports.deleteUser=(req,res)=>{
    const t_id=req.params.id;
    const query="Delete from transactions where t_id=?";

    db.query(query,[t_id],(err,results)=>{
        if(err){
            console.log('Error deleting user:',err);
        }else{
            res.json({message:'user deleted sucessfully'});
        }
    });
};



       


            
        
        
    

