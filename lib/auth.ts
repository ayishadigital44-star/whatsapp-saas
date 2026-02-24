import { prisma } from "./prisma";
import bcrypt from "bcryptjs";

export async function authenticateUser(
 email: string,
 password: string
) {

 const user = await prisma.user.findUnique({
   where: { email },
 });

 if (!user) return null;

 const valid = await bcrypt.compare(
   password,
   user.password
 );

 if (!valid) return null;

 return user;

}