const express = require('express');
const router = express.Router();

const pool = require('../config/db');


// ================= GET ALL FACULTY =================

router.get('/faculty', async (req, res) => {

    try {

        const result = await pool.query(`

            SELECT
            id,
            name
            FROM faculty
            WHERE LOWER(role)='faculty'
            ORDER BY name

        `);

        res.json(result.rows);

    }

    catch(err){

        console.log(err);

        res.status(500).json({
            message:'Server Error'
        });

    }

});



// ================= GET ALL SUBJECTS =================

router.get('/subjects', async (req,res)=>{

    try{

        const result = await pool.query(`

            SELECT
            id,
            subject_code,
            subject_name,
            semester
            FROM subjects
            ORDER BY semester,id

        `);

        res.json(result.rows);

    }

    catch(err){

        console.log(err);

        res.status(500).json({
            message:'Server Error'
        });

    }

});




// ================= ASSIGN SUBJECT =================

router.post('/assign-subject', async (req, res) => {

    try {

        const {
            faculty_id,
            subject_id,
            assigned_by
        } = req.body;


        const exists = await pool.query(

            `SELECT *
             FROM subject_allocations
             WHERE faculty_id=$1
             AND subject_id=$2`,

            [faculty_id, subject_id]

        );

        if (exists.rows.length > 0) {

            return res.status(400).json({

                message: "Subject already assigned"

            });

        }


        await pool.query(

            `INSERT INTO subject_allocations
            (faculty_id,subject_id,assigned_by)
            VALUES($1,$2,$3)`,

            [faculty_id, subject_id, assigned_by]

        );


        res.json({

            message: "Subject assigned successfully"

        });

    }

    catch (err) {

        console.log(err);

        res.status(500).json({

            message: "Server Error"

        });

    }

});

module.exports = router;