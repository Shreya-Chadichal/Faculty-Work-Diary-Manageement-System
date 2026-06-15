const pool = require('../config/db');

exports.updateEntry = async (req, res) => {
  const id = req.params.id;
  const { topic, present, absent } = req.body;

  try {
    await pool.query(
      `UPDATE timetable 
       SET topic=$1, present=$2, absent=$3 
       WHERE id=$4`,
      [topic, present, absent, id]
    );

    res.send("Updated successfully");

  } catch (err) {
    console.error(err);
    res.status(500).send("Error updating");
  }
};