import { pgTable, serial, varchar } from "drizzle-orm/pg-core";

const Persons = pgTable("Persons", {
    id: serial("id").primaryKey(),
    name: varchar("name", { length: 40 }).notNull(),
    age: varchar("age", { length: 2 }).notNull()
})

export { Persons };
