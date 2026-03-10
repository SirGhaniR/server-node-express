import connection from "../database/connection.js";

export const getStudent = (req, res) => {
  const idParam = req.params.id;

  const mainQuery = `SELECT * FROM students WHERE id = ?`;

  connection.query(mainQuery, idParam, (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "DB ERROR",
        error: error,
      });
    }
    if (!result || result.length == 0) {
      return res.status(404).json({
        message: "Student not found",
        data: null,
      });
    }
    res.status(200).json({
      message: "Student found.",
      data: result,
    });
  });
};

export const getStudents = (req, res) => {
  const mainQuery = "SELECT * FROM students";

  connection.query(mainQuery, (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "DB ERROR",
        error: error,
      });
    }
    if (!result || result.length == 0) {
      return res.status(404).json({
        message: "Students not found",
        data: null,
      });
    }
    res.status(200).json({
      message: "Students list found.",
      data: result,
    });
  });
};

export const createStudent = (req, res) => {
  const { name, classroom, major } = req.body;

  const mainQuery =
    "INSERT INTO students (name, classroom, major) VALUES (?, ?, ?)";

  connection.query(mainQuery, [name, classroom, major], (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "DB ERROR",
        error: error,
      });
    }
    const subQuery = "SELECT * FROM students WHERE id = ?";

    connection.query(subQuery, [result.insertId], (error, rows) => {
      if (error) {
        return res.status(500).json({
          message: "DB ERROR",
          error,
        });
      }

      res.status(201).json({
        message: "Student created successfully",
        data: rows[0],
      });
    });
  });
};

export const updateStudent = (req, res) => {
  const idParam = req.params.id;
  const { name, classroom, major } = req.body;

  const mainQuery =
    "UPDATE students SET name = ?, classroom = ?, major = ? WHERE id = ?";

  connection.query(
    mainQuery,
    [name, classroom, major, idParam],
    (error, result) => {
      if (error) {
        return res.status(500).json({
          message: "DB ERROR",
          error: error,
        });
      }
      if (!result || result.affectedRows == 0) {
        return res.status(404).json({
          message: "Student not found",
          data: null,
        });
      }
      const subQuery = "SELECT * FROM students WHERE id = ?";

      connection.query(subQuery, [idParam], (error, rows) => {
        if (error) {
          return res.status(500).json({
            message: "DB ERROR",
            error,
          });
        }

        res.status(200).json({
          message: "Student updated successfully",
          data: rows[0],
        });
      });
    },
  );
};

export const deleteStudent = (req, res) => {
  const idParam = req.params.id;

  const mainQuery = `DELETE FROM students WHERE id = ?`;

  connection.query(mainQuery, idParam, (error, result) => {
    if (error) {
      return res.status(500).json({
        message: "DB ERROR",
        error: error,
      });
    }
    if (!result || result.affectedRows === 0) {
      return res.status(404).json({
        message: "Student not found",
        data: null,
      });
    }
    res.status(200).json({
      message: "Student deleted successfully.",
      data: result,
    });
  });
};
