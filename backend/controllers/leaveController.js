const pool = require('../config/db');

// Apply Leave
exports.applyLeave = async (req, res) => {
  const { faculty_id, leave_date, reason } = req.body;

  try {
    const result = await pool.query(
      `INSERT INTO leave_requests (faculty_id, leave_date, reason)
       VALUES ($1, $2, $3) RETURNING *`,
      [faculty_id, leave_date, reason]
    );

    res.json(result.rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).send("Error applying leave");
  }
};

exports.getLeaves = async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM leave_requests");
    res.json(result.rows);
  } catch (err) {
    console.error(err);   // 👈 ADD THIS
    res.status(500).send(err.message); // 👈 SHOW ACTUAL ERROR
  }
};

// Approve Leave
exports.approveLeave = async (req, res) => {
  const { id } = req.params;

  try {
    await pool.query(
      "UPDATE leave_requests SET status='approved' WHERE id=$1",
      [id]
    );

    res.send("Leave approved");
  } catch (err) {
    res.status(500).send("Error approving leave");
  }
};