import { z } from "zod";

const personSchema = z.object({
    name: z.string().min(1, "Name is required").max(40, "Name is too long"),
    age: z.number().min(0, "Age must be a positive number").max(99, "Age must be less than 100")
});

export { personSchema };
