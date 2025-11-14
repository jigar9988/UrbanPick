 import { NextResponse } from "next/server";

 export async function GET() {
   const data = [
     { id: "p1", name: "Cafe Aroma", cityId: "ahmedabad" },
     { id: "p2", name: "Bistro Bay", cityId: "mumbai" },
   ];
   return NextResponse.json({ places: data });
 }

 export async function POST(req: Request) {
   const body = await req.json().catch(() => ({}));
   return NextResponse.json({ id: "new_id", ...body }, { status: 201 });
 }

