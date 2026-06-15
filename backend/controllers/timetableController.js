const pool = require('../config/db');

const days = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"];
const timeSlots = ["9-10", "10-11", "11-12", "1-2", "2-3"];

// 🎯 SUBJECT + FACULTY MAPPING
const subjectMap = {
  "MCA1-A": [
    { subject: "Mobile App Dev", faculty: 2 },
    { subject: "Cloud Computing", faculty: 3 },
    { subject: "Gen AI", faculty: 4 },
    { subject: "MAD Lab", faculty: 2, isLab: true }
  ],
  "MCA1-B": [
    { subject: "Mobile App Dev", faculty: 5 },
    { subject: "Cloud Computing", faculty: 6 },
    { subject: "Gen AI", faculty: 7 },
    { subject: "MAD Lab", faculty: 5, isLab: true }
  ],
  "MCA2-A": [
    { subject: "Deep Learning", faculty: 8 },
    { subject: "Full Stack", faculty: 9 },
    { subject: "DevOps", faculty: 10 },
    { subject: "Minor Project", faculty: 8, isLab: true }
  ],
  "MCA2-B": [
    { subject: "Deep Learning", faculty: 11 },
    { subject: "Full Stack", faculty: 12 },
    { subject: "DevOps", faculty: 1 },
    { subject: "Minor Project", faculty: 11, isLab: true }
  ]
};

// ✅ GENERATE TIMETABLE (THIS WAS MISSING / ISSUE)
exports.generateTimetable = async (req, res) => {
  try {
    await pool.query("DELETE FROM timetable");

    const sections = Object.keys(subjectMap);
    let usedSlots = {};

    for (let section of sections) {
      const subjects = subjectMap[section];

      for (let day of days) {
        for (let slot of timeSlots) {

          let assigned = false;
          const shuffled = [...subjects].sort(() => 0.5 - Math.random());

          for (let subj of shuffled) {
            const key = `${subj.faculty}-${day}-${slot}`;

            if (!usedSlots[key]) {
              const room = subj.isLab ? "Lab1" : "Room1";

              await pool.query(
                `INSERT INTO timetable 
                (faculty_id, section, subject, day, time_slot, room)
                VALUES ($1,$2,$3,$4,$5,$6)`,
                [
                  subj.faculty,
                  section,
                  subj.subject,
                  day,
                  slot,
                  room
                ]
              );

              usedSlots[key] = true;
              assigned = true;
              break;
            }
          }

          if (!assigned) {
            console.log("⚠️ No faculty available:", section, day, slot);
          }
        }
      }
    }

    res.send("✅ Timetable generated successfully");

  } catch (err) {
    console.error(err);
    res.status(500).send("Error generating timetable");
  }
};



// ✅ FETCH TIMETABLE
exports.getTimetable = async (req, res) => {
  try {
    const facultyId = req.params.id;

    const result = await pool.query(
      `SELECT 
         id, 
         day, 
         subject, 
         time_slot AS time, 
         room, 
         section,
         topic,
         present,
         absent
       FROM timetable 
       WHERE faculty_id=$1
       ORDER BY day, time_slot`,
      [facultyId]
    );

    res.json(result.rows);

  } catch (err) {
    console.error(err);
    res.status(500).send("Error fetching timetable");
  }
};