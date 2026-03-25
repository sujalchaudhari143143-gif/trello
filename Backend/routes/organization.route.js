const mongoose = require("mongoose");
const { organizationModel } = require("../db");

async function createOrganization(req, res) {
    const { title, description } = req.body;
    const userId = req.userId

    if (!title) {
        res.status(403).json({ Message : "title is compulsary to create an organization"});
        return;
    }

    try {
        const organization = await organizationModel.create({
        title : title,
        description : description,
        adminId : userId
    });

    res.status(200).json({ 
        Message : "organization created Successfully",
        organization : organization
    });
    } catch (error) {
        res.status(403).json({ Message : "problem while creating an organisation"});
        return;
    }

};

async function getAllOrganizations(req, res) {
    const userId = req.userId;

    try {
        const AllOrganizations = await organizationModel.find({
            adminId : userId
        });

        res.status(200).json({ AllOrganizations : AllOrganizations });

    } catch (error) {
        res.status(403).json({ Message : "there is a problem while fetching all organization"});
        return;
    }
};

async function getOneOrganization(req, res) {
    const userId = req.userId;

    const organizationId = req.query.organizationId;

    try {
        const organization = await organizationModel.findOne({
            _id : organizationId,
            adminId : userId
        });

        if (organization === null) {
            res.status(403).json({ Message : "you cant access others organization"});
            return;
        }

        res.status(200).json({ organization : organization });

    } catch (error) {
        res.status(403).json({ Message : "there is a problem while fetching a organization"})
    }
};

async function deleteOrganization(req, res) {
    const userId = req.userId;

    const organizationId = req.query.organizationId;

    try {
        const organization = await organizationModel.deleteOne({
            _id : organizationId,
            adminId : userId
        });

        if (organization.deletedCount === 0) {
            res.status(403).json({ Message : "organization is not found to delete"});
            return;
        }

        res.status(200).json({ Message : "the organization is deleted successfully" });

    } catch (error) {
        res.status(403).json({ Message : "there is a problem while fetching a organization"})
    }
};

module.exports = {
    createOrganization,
    getAllOrganizations,
    getOneOrganization,
    deleteOrganization
}

