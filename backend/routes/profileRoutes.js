const express = require('express');

const router = express.Router();

const pool = require('../config/db');



router.get('/:id', async (req, res) => {

    try {

        const result = await pool.query(

            `
            SELECT

            faculty.id,
            faculty.name,
            faculty.email,
            faculty.department,

            subjects.name as subject

            FROM faculty

            LEFT JOIN subjects
            ON faculty.subject_id=subjects.id

            WHERE faculty.id=$1
            `,

            [req.params.id]

        );


        res.json(result.rows[0]);

    }

    catch (err) {

        console.log(err);

        res.status(500).json({
            message: "Server Error"
        });

    }

});


module.exports = router;