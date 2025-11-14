 import { NextResponse } from "next/server";

 export async function POST(req: Request) {
   const body = await req.json().catch(() => ({}));
   return NextResponse.json({ id: "rev_1", ...body }, { status: 201 });
 }

