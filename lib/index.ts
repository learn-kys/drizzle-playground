import 'dotenv/config';
import { drizzle } from 'drizzle-orm/node-postgres';
import * as schema from './db/schema/index';


// passing schema here, to enable query api, without this you only able to write sql like query
export const db = drizzle(process.env.DATABASE_URL!, { schema });