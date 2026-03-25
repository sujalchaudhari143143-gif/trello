const express = require("express");
const app = express();
const cors = require("cors");
const PORT = 3000;
const dotenv = require("dotenv");
dotenv.config();
const DATABASE_URL = process.env.DATABASE_URL;
const mongoose = require("mongoose");
const { signup, signin } = require("./routes/register.route");
const { auth } = require("./auth");
const { createOrganization, getAllOrganizations, getOneOrganization, deleteOrganization } = require("./routes/organization.route");
const { addMember, getAllMembers, deleteMember } = require("./routes/organization-member.route");
const { createBoard, getAllBoards, getOneBoard, deleteBoard } = require("./routes/board.route");
const { createIssue, getAllIssues, getOneIssue, deleteIssue, updateIssueStatus } = require("./routes/issue.route");
const { getAllBoardsForMember, getAllIssuesForMember, updateIssueStatusByMember } = require("./routes/member.route");


async function main() {
    await mongoose.connect(DATABASE_URL);
    console.log("the database is connected to the Backend");
}
main();

app.use(express.json());
app.use(cors());

app.post("/signup", signup);
app.post("/signin", signin);

//add middleware here
app.use(auth);

// organization routes
app.post("/organization", createOrganization);
app.get("/organizations", getAllOrganizations);
app.get("/organization", getOneOrganization);
app.delete("/organization", deleteOrganization);

// organization member routes
app.post("/add-member-to-organization", addMember);
app.get("/organization-members", getAllMembers);
app.delete("/delete-member", deleteMember);

// board routes
app.post("/board", createBoard);
app.get("/boards", getAllBoards);
app.get("/board", getOneBoard);
app.delete("/board", deleteBoard);

// issue routes
app.post("/create-issue", createIssue);
app.get("/issues", getAllIssues);
app.get("/issue", getOneIssue);
app.delete("/delete-issue", deleteIssue);
app.put("/update-issue-status", updateIssueStatus);

// member routes
app.get("/member-boards", getAllBoardsForMember);
app.get("/member-issues", getAllIssuesForMember);
app.put("/member-update-issue-status", updateIssueStatusByMember);


app.listen(PORT, () => {
    console.log("the server is listning on port " + PORT);
});