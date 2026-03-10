import express from "express";
import auth from "./middlewares/auth.js";
import studentRoute from "./routes/student.route.js";

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/service/students", studentRoute);

app.get("/", (req, res) => {
  res.send({
    message: "Hello World!",
  });
});

app.get("/auth", auth, (req, res) => {
  res.status(200).send({
    message: "Auth success!",
  });
});

app.listen(PORT, () => {
  console.log(`App listening on PORT ${PORT}`);
});

export default app;
