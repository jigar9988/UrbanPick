 import { NextResponse } from "next/server";

 export async function POST() {
   // Simulate successful upload
   return NextResponse.json(
     {
       url: "https://res.cloudinary.com/demo/image/upload/sample.jpg",
       publicId: "sample",
     },
     { status: 201 }
   );
 }

