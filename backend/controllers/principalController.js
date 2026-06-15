const pool = require('../config/db');

exports.getAllFaculty = async (req,res) => {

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
  catch(err){

    console.log(err);

    res.status(500).send("Server Error");

  }

};