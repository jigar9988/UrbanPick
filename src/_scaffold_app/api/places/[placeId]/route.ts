 import { NextResponse } from "next/server";

 type Ctx = { params: { placeId: string } };

 export async function GET(_req: Request, { params }: Ctx) {
   return NextResponse.json({ id: params.placeId, name: "Sample Place" });
 }

 export async function PUT(req: Request, { params }: Ctx) {
   const body = await req.json().catch(() => ({}));
   return NextResponse.json({ id: params.placeId, ...body });
 }

 export async function DELETE(_req: Request, { params }: Ctx) {
   return new NextResponse(null, { status: 204, statusText: `Deleted ${params.placeId}` });
 }

