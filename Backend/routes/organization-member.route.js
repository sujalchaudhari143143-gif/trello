const { organizationModel } = require("../db");

async function addMember(req, res) {
    const userId = req.userId;
    const memberUserId = req.query.memberUserId;
    const organizationId = req.body.organizationId;

    if (!memberUserId || !organizationId) {
        res.status(403).json({ Message: "memberUserId & organization Id is must to add member to organization" });
        return;
    }

    try {
        const organization = await organizationModel.findOneAndUpdate({
            _id: organizationId,
            adminId: userId
        }, {
            $addToSet: { members: memberUserId }
        },
            { new: true }
        );

        if (organization === null) {
            res.status(403).json({ Message: "you cant add member to others organization" });
        }

        res.status(200).json({ Message: "member is added to the organization" })
    } catch (error) {
        res.status(403).json({ Message: "there is a problem while add member to organization" });
        return;
    }
};

async function getAllMembers(req, res) {
    const userId = req.userId;

    const organizationId = req.body.organizationId;

    if (!organizationId) {
        res.status(403).json({ Message: "organization Id is must to get members of an organization" });
        return;
    }

    try {
        const getMembers = await organizationModel.findOne({
            _id: organizationId,
            adminId: userId
        });

        if (getMembers === null) {
            res.status(403).json({ Message: "you cant get members of others organization" });
            return;
        };

        res.status(200).json({ organizationMembers: getMembers.members });

    } catch (error) {
        res.status(403).json({ Message: "there is a problem while getting all members of an organization" });
        return;
    }
};

async function deleteMember(req, res) {
    const userId = req.userId;
    const memberUserId = req.query.memberUserId;
    const organizationId = req.body.organizationId;

    if (!memberUserId || !organizationId) {
        res.status(403).json({ Message: "memberUserId & organization Id is must to delete member of an organization" });
        return;
    }

    try {
        const deleteOrg = await organizationModel.findOneAndUpdate({
            _id : organizationId,
            adminId : userId
        }, {
            $pull : { members : memberUserId }
        }, 
        { new : true });

        if (deleteOrg === null) {
            res.status(403).json({ Message: "you cant delete a member of others organization" });
            return;
        }

        res.status(200).json({ Message : "member deleted successfully from an organization"});
        
    } catch (error) {
        res.status(403).json({ Message: "there is a problem while deleting a member from an organisation" });
        return;
    }
};

module.exports = {
    addMember,
    getAllMembers,
    deleteMember
}

