const express = require('express');
const router = express.Router();
const pool = require('../config/db');


// FACULTY APPLY LEAVE
router.post('/apply', async (req,res)=>{

try{

const {
faculty_id,
leave_date,
reason

}=req.body;


await pool.query(

`INSERT INTO leave_requests
(faculty_id,leave_date,reason,status)

VALUES($1,$2,$3,'Pending')`,

[
faculty_id,
leave_date,
reason
]

);

res.json({
message:"Leave Applied Successfully"
});

}
catch(err){

console.log(err);

res.status(500).json({
message:"Server error"
});

}

});




// HOD GET ALL REQUESTS

router.get('/',async(req,res)=>{

try{

const result=await pool.query(

`SELECT
leave_requests.*,
faculty.name

FROM leave_requests

JOIN faculty

ON faculty.id=
leave_requests.faculty_id

ORDER BY id DESC`

);

res.json(result.rows);

}
catch(err){

console.log(err);

res.status(500).json({
message:"Server error"
});

}

});




// APPROVE

router.put('/approve/:id',async(req,res)=>{

try{

await pool.query(

`UPDATE leave_requests
SET status='Approved'
WHERE id=$1`,

[req.params.id]

);

res.json({
message:"Approved"
});

}
catch(err){

console.log(err);

}

});




// REJECT

router.put('/reject/:id',async(req,res)=>{

try{

await pool.query(

`UPDATE leave_requests
SET status='Rejected'
WHERE id=$1`,

[req.params.id]

);

res.json({
message:"Rejected"
});

}
catch(err){

console.log(err);

}

});


module.exports=router;