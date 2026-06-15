const express = require('express');
const router = express.Router();
const pool = require('../config/db');


// ================= DASHBOARD STATS =================

router.get('/stats', async (req, res) => {

  try {

    const facultyCount =
      await pool.query(
        'SELECT COUNT(*) FROM faculty'
      );

    const departmentCount =
      await pool.query(
        'SELECT COUNT(*) FROM departments'
      );

    const diaryCount =
      await pool.query(
        'SELECT COUNT(*) FROM work_diary'
      );

    const leaveCount =
      await pool.query(
        'SELECT COUNT(*) FROM leave_requests'
      );

    res.json({
      facultyCount:
        facultyCount.rows[0].count,

      departmentCount:
        departmentCount.rows[0].count,

      diaryCount:
        diaryCount.rows[0].count,

      leaveCount:
        leaveCount.rows[0].count
    });

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});



// ================= FACULTY =================

router.get('/faculty', async (req, res) => {

  try {

    const result = await pool.query(`
      SELECT
      f.id,
      f.name,
      f.email,
      f.role,
      d.name AS department
      FROM faculty f
      LEFT JOIN departments d
      ON f.dept_id = d.id
      ORDER BY f.id
    `);

    res.json(result.rows);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});



// ================= DEPARTMENTS =================

router.get('/departments', async (req, res) => {

  try {

    const result =
      await pool.query(
        'SELECT * FROM departments'
      );

    res.json(result.rows);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});



// ================= LEAVES =================

router.get('/leaves', async (req, res) => {

  try {

    const result =
      await pool.query(`
        SELECT
        lr.*,
        f.name
        FROM leave_requests lr
        JOIN faculty f
        ON lr.faculty_id = f.id
      `);

    res.json(result.rows);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});



// ================= WORK DIARY =================

router.get('/workdiary', async (req, res) => {

  try {

    const result =
      await pool.query(`
        SELECT *
        FROM work_diary
        ORDER BY entry_date DESC
      `);

    res.json(result.rows);

  }

  catch (err) {

    console.log(err);

    res.status(500).json({
      message: 'Server Error'
    });

  }

});

// ================= PRINCIPAL PROFILE =================

// ================= PRINCIPAL PROFILE =================

router.get('/principal-profile', async(req,res)=>{

  try{

    const result = await pool.query(`

      SELECT
        id,
        name,
        email,
        designation,
        qualification,
        experience,
        area_of_interest,
        photo,
        department

      FROM faculty

      WHERE role = 'PRINCIPAL'

      LIMIT 1

    `);

    res.json(result.rows[0]);

  }
  catch(err){

    console.log(err);

    res.status(500).json({
      message:'Server Error'
    });

  }

});

module.exports = router;