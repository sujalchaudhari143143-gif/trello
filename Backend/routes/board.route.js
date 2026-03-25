const { boardModel, organizationModel } = require("../db");

async function createBoard(req, res) {
    const userId = req.userId;
    const { title, organizationId } = req.body;

    if (!title || !organizationId) {
        res.status(403).json({ Message : "title & organizationId is must to create a board"});
        return;
    }

    try {

        const isValidAdmin = await organizationModel.findOne({
            _id : organizationId,
            adminId : userId
        });

        if (isValidAdmin === null) {
            res.status(403).json({ Message : "you are not allowed to create board in others organization"});
            return;
        }

        const createdBoard = await boardModel.create({
            title : title,
            organizationId : organizationId
        });

        res.status(200).json({ 
            Message : "board is created successfully",
            boardDetails : createdBoard
        });

    } catch (error) {
        res.status(403).json({ Message : "there is a problem while creating a board"});
        return;
    }


};

async function getAllBoards(req, res) {
    const userId = req.userId;
    const organizationId = req.query.organizationId;

    if (!organizationId) {
        res.status(403).json({ Message : "organizationId is must to get all boards"});
        return;
    }

    try {
        const isValidAdmin = await organizationModel.findOne({
            _id : organizationId,
            adminId : userId
        });

        if (isValidAdmin === null) {
            res.status(403).json({ Message : "you are not allowed to get others boards"});
            return;
        };

        const AllBoards = await boardModel.find({
            organizationId : organizationId
        });

        res.status(200).json({ AllBoards : AllBoards });
        
    } catch (error) {
        res.status(403).json({ Message : "there is a problem while getting all boards"});
        return;
    }
    
};

async function getOneBoard(req, res) {
    const userId = req.userId;
    const boardId = req.query.boardId; 
    const organizationId = req.body.organizationId;

    if (!boardId || !organizationId) {
        res.status(403).json({ Message : "boardId & organizationId is must to get a board"});
        return;
    }

    try {
        const isValidAdmin = await organizationModel.findOne({
            _id : organizationId,
            adminId : userId
        });

        if (isValidAdmin === null) {
            res.status(403).json({ Message : "you are not allowed to get others board"});
            return;
        };

        const isValidBoard = await boardModel.findOne({
            _id : boardId,
            organizationId : organizationId
        });

        if (isValidBoard === null) {
            res.status(403).json({ Message : "you are not allowed to get others board (2)"});
            return;
        }

        res.status(200).json({ Board : isValidBoard });
        
    } catch (error) {
        res.status(403).json({ Message : "there is a problem while getting a board"});
        return;
    }
};

async function deleteBoard(req, res) {
    const userId = req.userId;
    const boardId = req.query.boardId; 
    const organizationId = req.body.organizationId;

    if (!boardId || !organizationId) {
        res.status(403).json({ Message : "boardId & organizationId is must to delete a board"});
        return;
    }

    try {
        const isValidAdmin = await organizationModel.findOne({
            _id : organizationId,
            adminId : userId
        });

        if (isValidAdmin === null) {
            res.status(403).json({ Message : "you are not allowed to delete others board"});
            return;
        };

        const isValidBoard = await boardModel.findOneAndDelete({
            _id : boardId,
            organizationId : organizationId
        });

        if (isValidBoard === null) {
            res.status(403).json({ Message : "you are not allowed to delete others board (2)"});
            return;
        }

        res.status(200).json({ Message : "Board Deleted Successfully" });
        
    } catch (error) {
        res.status(403).json({ Message : "there is a problem while getting a board"});
        return;
    }
};

module.exports = {
    createBoard,
    getAllBoards,
    getOneBoard,
    deleteBoard
};