import { db } from "../db/index.ts";
import { Persons } from "../db/schema2.ts";

type CreatePersonInput = {
    name: string;
    age: string;
};

const createPerson = async ({ name, age }: CreatePersonInput) => {
    const created = await db
        .insert(Persons)
        .values({ name, age })
        .returning({ id: Persons.id, name: Persons.name, age: Persons.age });

    return created[0] ?? null;
};

const getAllPersons = async () => {
    return db
        .select({ id: Persons.id, name: Persons.name, age: Persons.age })
        .from(Persons);
};

export { createPerson, getAllPersons };
