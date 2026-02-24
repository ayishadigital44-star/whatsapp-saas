import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import { authenticateUser } from "@/lib/auth";

const handler = NextAuth({

 providers: [

   CredentialsProvider({

     name: "credentials",

     credentials: {
       email: {},
       password: {},
     },

     async authorize(credentials) {

       if (!credentials) return null;

       const user =
         await authenticateUser(
           credentials.email,
           credentials.password
         );

       if (!user) return null;

       return {
         id: user.id,
         email: user.email,
       };

     },

   }),

 ],

 session: {
   strategy: "jwt",
 },

 secret: process.env.NEXTAUTH_SECRET,

});

export { handler as GET, handler as POST };