require("dotenv").config();
const app = require("./src/app.js");
const PORT = 3000;
const connectToDB = require("./src/config/database.js");
const {
  resume,
  selfDescription,
  jobDescription,
} = require("./src/services/temp.js");

const generateInterviewReport = require("./src/services/ai.services.js");

app.get("/", (req, res) => {
  res.send("backend setup");
});

connectToDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`listening on port: ${PORT}`);
    });
  })
  .catch((err) => {
    console.log("Database connection failed:", err);
  });

generateInterviewReport({ resume, jobDescription, selfDescription });
