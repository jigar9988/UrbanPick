 import { NextResponse } from "next/server";

 export async function GET() {
   const data = [
     { id: "ahmedabad", name: "Ahmedabad" },
     { id: "mumbai", name: "Mumbai" },
   ];
   return NextResponse.json({ cities: data });
 }

