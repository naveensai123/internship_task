import express from "express";
import { registerPerson, listPersons } from "../controllers/person.controller.ts";
import { personSchema } from "../validators/person.validator.ts";

const router = express.Router();

// CREATE PERSON
router.post("/create-person", (req, res, next) => {
    try {
        personSchema.parse(req.body);
        next();
    } catch (err: any) {
        return res.status(400).json({
            error: err.errors[0].message
        });
    }
}, registerPerson);

// LIST PERSONS
router.get("/get-person", listPersons);

export default router;
