const mongoose = require("mongoose");
const { type } = require("os");
const { ref, title } = require("process");
const Schema = mongoose.Schema;
const ObjectId = mongoose.Schema.Types.ObjectId;

const userSchema = new Schema({
    username : { type : String, unique : true, required : true },
    password : { type : String, required : true }
});

const organizationSchema = new Schema({
    title : { type : String, required : true },
    description : { type : String, default : "" },
    adminId : { type : ObjectId, ref : "Users", required : true },
    members : [{ type : ObjectId, ref : "Users"}]
});

const boardSchema = new Schema({
    title : { type : String, required : true },
    organizationId : { type : ObjectId, ref : "Organizations", required : true }
});

const issueSchema = new Schema({
    title : { type : String, required : true },
    boardId : { type : ObjectId, ref : "Boards" },
    status : { type : String, enum : ["up-next", "in-progress", "done"], default : "up-next"}
});


const userModel = mongoose.model("Users", userSchema);
const organizationModel = mongoose.model("Organizations", organizationSchema);
const boardModel = mongoose.model("Boards", boardSchema);
const issueModel = mongoose.model("Issues", issueSchema);

module.exports = {
    userModel,
    organizationModel,
    boardModel,
    issueModel
}
