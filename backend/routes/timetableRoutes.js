const express = require('express');

const router = express.Router();

const pool = require('../config/db');


router.get('/:facultyId', async (req, res) => {

  try {

    const result = await pool.query(

      `SELECT *
       FROM timetable
       WHERE faculty_id = $1
       ORDER BY id`,

      [req.params.facultyId]

    );

    res.json(result.rows);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  }

});

module.exports = router;