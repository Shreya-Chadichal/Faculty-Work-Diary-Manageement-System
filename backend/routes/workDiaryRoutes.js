const express = require('express');
const router = express.Router();
const pool = require('../config/db');


// SAVE WORK DIARY ENTRY

router.post('/save', async (req, res) => {

    try {

        const {
            timetable_id,
            topic,
            present,
            absent,
            remarks
        } = req.body;

        const result = await pool.query(

            `INSERT INTO work_diary
            (
                timetable_id,
                topic,
                present,
                absent,
                remarks
            )
            VALUES
            (
                $1,$2,$3,$4,$5
            )
            RETURNING *`,

            [
                timetable_id,
                topic,
                present,
                absent,
                remarks
            ]

        );

        res.status(201).json(result.rows[0]);

    }

    catch(err){

        console.log(err);

        res.status(500).json({
            message:'Server Error'
        });

    }

});



// GET FACULTY REPORT

router.get('/faculty/:facultyId', async (req, res) => {

    try {

        const { facultyId } = req.params;

        const result = await pool.query(

            `
            SELECT
                wd.id,
                wd.entry_date,
                wd.topic,
                wd.present,
                wd.absent,
                wd.remarks,
                t.subject

            FROM work_diary wd

            JOIN timetable t
            ON wd.timetable_id = t.id

            WHERE t.faculty_id = $1

            ORDER BY wd.entry_date DESC
            `,

            [facultyId]

        );

        res.json(result.rows);

    }

    catch(err){

        console.log(err);

        res.status(500).json({
            message:'Server Error'
        });

    }

});
module.exports = router;