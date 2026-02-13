import bcrypt from "bcrypt";
import { eq } from "drizzle-orm";
import { db } from "../db/index.ts";
import { users } from "../db/schema.ts";

type CreateUserInput = {
    name: string;
    email: string;
    password: string;
};

type UpdatePasswordInput = {
    email: string;
    newPassword: string;
};

const createUser = async ({ name, email, password }: CreateUserInput) => {
    const hashedPassword = await bcrypt.hash(password, 10);

    await db.insert(users).values({
        name,
        email,
        password: hashedPassword
    });
};

const updateUserPassword = async ({ email, newPassword }: UpdatePasswordInput) => {
    const hashedPassword = await bcrypt.hash(newPassword, 10);

    const updatedUsers = await db
        .update(users)
        .set({ password: hashedPassword })
        .where(eq(users.email, email))
        .returning({ id: users.id });

    return updatedUsers.length;
};

const getUserByEmail = async (email: string) => {
    const results = await db
        .select()
        .from(users)
        .where(eq(users.email, email));

    return results[0] ?? null;
};

const getUserById = async (id: number) => {
    const results = await db
        .select()
        .from(users)
        .where(eq(users.id, id));

    return results[0] ?? null;
};

const isPasswordMatch = async (password: string, hashedPassword: string) => {
    return bcrypt.compare(password, hashedPassword);
};

export {
    createUser,
    updateUserPassword,
    getUserByEmail,
    getUserById,
    isPasswordMatch
};
