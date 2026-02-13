import dotenv from "dotenv";
dotenv.config();

import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";
import * as schema from "./schema";
import * as schema2 from "./schema2";

const client = postgres(process.env.DATABASE_URL!);

export const db = drizzle(client, { schema: { ...schema, ...schema2 } });
