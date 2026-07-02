const pool = require('../config/db');

// ================= LOGIN =================

exports.login = async (req, res) => {
    console.log("LOGIN REQUEST:", req.body);
  try {

    const { email, password, role } = req.body;

    const result = await pool.query(

      `SELECT f.*, d.name AS department_name
       FROM faculty f
       LEFT JOIN departments d
       ON f.dept_id = d.id
       WHERE f.email=$1
       AND f.password=$2`,

      [email, password]

    );

    if (result.rows.length === 0) {

      return res.status(401).send("Invalid credentials");

    }

    const user = result.rows[0];
        console.log("USER FOUND:", user);
    if (
      user.role.toLowerCase() !==
      role.toLowerCase()
    ) {

      return res.status(401).send(
        `This account is not a ${role}`
      );

    }

    res.json(user);

  }
  catch (err) {

    console.log(err);

    res.status(500).send("Server Error");

  }

};


// ================= REGISTER =================

exports.register = async (req, res) => {

  try {

    const {
      name,
      email,
      password,
      dept_id
    } = req.body;


    const existing = await pool.query(

      `SELECT * FROM faculty
       WHERE email=$1`,

      [email]

    );

    if (existing.rows.length > 0) {

      return res.status(400).json({
        message: "Email already exists"
      });

    }


    const result = await pool.query(

      `INSERT INTO faculty
      (
        name,
        email,
        password,
        role,
        dept_id
      )

      VALUES
      (
        $1,
        $2,
        $3,
        'faculty',
        $4
      )

      RETURNING *`,

      [
        name,
        email,
        password,
        dept_id
      ]

    );

    res.status(201).json({

      message: "Faculty Registered Successfully",

      faculty: result.rows[0]

    });

  }
  catch (err) {

    console.log(err);

    res.status(500).json({
      message: "Server Error"
    });

  }

};