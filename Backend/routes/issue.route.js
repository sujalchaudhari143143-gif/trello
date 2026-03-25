const { boardModel, organizationModel, issueModel } = require("../db");

async function createIssue(req, res) {
    const userId = req.userId;
    const boardId = req.query.boardId;
    const title = req.body.title;

    if (!boardId) {
        res.status(403).json({ Message: "boardId is must to create an issue" });
        return;
    };

    try {
        const board = await boardModel.findOne({
            _id: boardId
        });

        if (board === null) {
            res.status(403).json({ Message: "board is not exist in our db" });
            return;
        };

        const organizationId = board.organizationId;

        const organization = await organizationModel.findOne({
            _id: organizationId,
            adminId: userId
        });

        if (organization === null) {
            res.status(403).json({ Message: "you cant create issue in others board" });
            return;
        };

        const issue = await issueModel.create({
            title: title,
            boardId: boardId
        });

        res.status(200).json({
            Message: "issue created successfully",
            issueDetails: issue
        });

    } catch (error) {
        res.status(403).json({ Message: "there is a problem while creating a issue" });
        return;
    }

};

async function getAllIssues(req, res) {
    const userId = req.userId;
    const boardId = req.query.boardId;

    if (!boardId) {
        res.status(403).json({ Message: "boardId is must to get all issues" });
        return;
    };

    try {
        const board = await boardModel.findOne({
            _id: boardId
        });

        const organizationId = board.organizationId;

        const organization = await organizationModel.findOne({
            _id: organizationId,
            adminId: userId
        });

        if (organization === null) {
            res.status(403).json({ Message: "you cant get others all issues" });
            return;
        };

        const AllIssues = await issueModel.find({
            boardId: boardId
        });

        res.status(200).json({ AllIssues: AllIssues });


    } catch (error) {
        res.status(403).json({ Message: "there is a problem while getting all issues" });
        return;
    }
};

async function getOneIssue(req, res) {
    const userId = req.userId;
    const issueId = req.query.issueId;
    const boardId = req.body.boardId;

    if (!boardId || !issueId) {
        res.status(403).json({ Message: "boardId & issueId is must to get a issue" });
        return;
    };

    try {
        const board = await boardModel.findOne({
            _id: boardId
        });

        const organizationId = board.organizationId;

        const organization = await organizationModel.findOne({
            _id: organizationId,
            adminId: userId
        });

        if (organization === null) {
            res.status(403).json({ Message: "you cant get others issue" });
            return;
        };

        const oneIssue = await issueModel.findOne({
            _id: issueId,
            boardId: boardId
        });

        if (oneIssue === null) {
            res.status(403).json({ Message: "you cant get others issue (2)" });
            return;
        };

        res.status(200).json({ Issue: oneIssue });


    } catch (error) {
        res.status(403).json({ Message: "there is a problem while getting a issue" });
        return;
    }
};

async function deleteIssue(req, res) {
    const userId = req.userId;
    const issueId = req.query.issueId;
    const boardId = req.body.boardId;

    if (!boardId || !issueId) {
        res.status(403).json({ Message: "boardId & issueId is must to delete a issue" });
        return;
    };

    try {
        const board = await boardModel.findOne({
            _id: boardId
        });

        const organizationId = board.organizationId;

        const organization = await organizationModel.findOne({
            _id: organizationId,
            adminId: userId
        });

        if (organization === null) {
            res.status(403).json({ Message: "you cant delete others issue" });
            return;
        };

        const deleteIssue = await issueModel.deleteOne({
            _id: issueId,
            boardId: boardId
        });

        if (deleteIssue.deletedCount === 0) {
            res.status(403).json({ Message: "you cant delete others issue (2)" });
            return;
        };

        res.status(200).json({ Message: "issue is deleted successfully" });


    } catch (error) {
        res.status(403).json({ Message: "there is a problem while deleting a issue" });
        return;
    }
};

async function updateIssueStatus(req, res) {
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
            _id: organizationId,
            adminId: userId
        });

        if (organization === null) {
            res.status(403).json({ Message: "you cant update others issue status" });
            return;
        };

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
            res.status(403).json({ Message: "you cant update others issue status (2)" });
            return;
        };

        res.status(200).json({ Message : "issue is updated successfully" });


    } catch (error) {
        res.status(403).json({ Message: "there is a problem while updating a issue" });
        return;
    }
};

module.exports = {
    createIssue,
    getAllIssues,
    getOneIssue,
    deleteIssue,
    updateIssueStatus
}