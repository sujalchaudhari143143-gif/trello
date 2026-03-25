const { boardModel, organizationModel, issueModel } = require("../db");

async function getAllBoardsForMember(req, res) {
    const userId = req.userId;
    const organizationId = req.query.organizationId;

    if (!organizationId) {
        res.status(403).json({ Message : "organizationId is must to get boards by members"});
        return;
    };

    const organization = await organizationModel.findOne({
        _id : organizationId,
    });

    if (organization === null) {
        res.status(403).json({ Message : "organization not found"});
        return;
    };

    if (!organization.members.includes(userId)) {
        res.status(403).json({ Message : "you are not allowed to access this boards"});
        return;
    }

    const board = await boardModel.find({
        organizationId : organizationId
    });

    res.status(403).json({ board : board });

};

async function getAllIssuesForMember(req, res) {
    const userId = req.userId;
    const boardId = req.query.boardId;

    if (!boardId) {
        res.status.json({ Message : "boardId is must to get all issue for member"});
        return;
    };

    try {
        const board = await boardModel.findOne({
        _id : boardId
    });

    if (board === null) {
        res.status.json({ Message : "board not found"});
        return;
    };

    const organizationId = board.organizationId;

    const organization = await organizationModel.findOne({
        _id : organizationId
    });

    if (!organization.members.includes(userId)) {
        res.status(403).json({ Message : "you are not allowed to access this issues for member"});
        return;
    };

    const AllIssues = await issueModel.find({
        boardId : boardId
    });

    res.status(200).json({ AllIssues : AllIssues });

    } catch (error) {
        res.status.json({ Message : "there is a problem while getting all issues for member"});
        return;
    }
  
};

async function updateIssueStatusByMember(req, res) {
    const userId = req.userId;
    const issueId = req.query.issueId;
    const boardId = req.body.boardId;
    const status = req.body.status;

    const allowedStatus = ["up-next", "in-progress", "done"];

    if (!allowedStatus.includes(status)) {
        res.status(400).json({
            message: "Invalid status value",
        });
        return;
    };

    if (!boardId || !issueId) {
        res.status(403).json({ Message: "boardId, issueId & status is must to update a issue" });
        return;
    };

    try {
        const board = await boardModel.findOne({
            _id: boardId
        });

        const organizationId = board.organizationId;

        const organization = await organizationModel.findOne({
            _id: organizationId
        });

        if (!organization.members.includes(userId)) {
            res.status(403).json({ Message: "you cant update othes issue by member" });
            return;
        }

        const updateIssue = await issueModel.findOneAndUpdate({
            _id: issueId,
            boardId: boardId
            }, {
            status: status
            },
            {
                new: true
            });

        if (updateIssue === null) {
            res.status(403).json({ Message: "you cant update others issue status (2) by member" });
            return;
        };

        res.status(200).json({ Message : "issue is updated successfully" });


    } catch (error) {
        res.status(403).json({ Message: "there is a problem while updating a issue by member" });
        return;
    }


};

module.exports = {
    getAllBoardsForMember,
    getAllIssuesForMember,
    updateIssueStatusByMember
};