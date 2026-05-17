import { db } from "@/lib";
import { usersTable } from "@/lib/db/schema/user";

async function insertData() {
  await db.insert(usersTable).values({
    name: "kys",
    age: 20,
    email: "kys1@example.com",
  });
}

export default async function Page() {
  await insertData();
  const data = await db.query.usersTable.findMany();
  console.log(data);
  return null;
}