import type { Request, Response } from "express";
import { createPerson, getAllPersons } from "../services/person.service.ts";

const registerPerson = async (req: Request, res: Response) => {
    try {
        const { name, age } = req.body;

        const person = await createPerson({ name, age });

        if (!person) {
            return res.status(500).json({
                error: "Failed to create person"
            });
        }

        res.json({
            message: "Person created successfully"
        });
    } catch (error) {
        console.error("PERSON CREATE ERROR ", error);
        res.status(500).json({
            error: "Something went wrong"
        });
    }
};

const listPersons = async (req: Request, res: Response) => {
    try {
        const persons = await getAllPersons();

        res.json({
            message: "Persons fetched successfully",
            persons
        });
    } catch (error) {
        console.error("PERSON LIST ERROR ", error);
        res.status(500).json({
            error: "Something went wrong"
        });
    }
};

export { registerPerson, listPersons };
