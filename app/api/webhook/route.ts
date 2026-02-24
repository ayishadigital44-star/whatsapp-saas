import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";
import { sendWhatsAppMessage } from "@/lib/whatsapp";

export async function GET(req: NextRequest) {

 const mode =
   req.nextUrl.searchParams.get("hub.mode");

 const token =
   req.nextUrl.searchParams.get(
     "hub.verify_token"
   );

 const challenge =
   req.nextUrl.searchParams.get(
     "hub.challenge"
   );

 if (
   mode === "subscribe" &&
   token === process.env.VERIFY_TOKEN
 ) {
   return new NextResponse(challenge);
 }

 return new NextResponse("Error");

}

export async function POST(req: NextRequest) {

 const body = await req.json();

 const message =
   body.entry?.[0]?.changes?.[0]
     ?.value?.messages?.[0];

 if (!message)
   return NextResponse.json({ ok: true });

 const from = message.from;

 const text =
   message.text?.body?.toLowerCase();

 if (text === "menu") {

   const items =
     await prisma.menuItem.findMany();

   let menuText = "Menu:\n\n";

   items.forEach((item) => {
     menuText += `${item.name} - AED ${item.price}\n`;
   });

   await sendWhatsAppMessage(
     from,
     menuText
   );

 }

 return NextResponse.json({ ok: true });

}