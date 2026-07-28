import { NextResponse } from "next/server";
import { v2 as cloudinary } from "cloudinary";

import { requireSession } from "@/lib/session";

// Signs Cloudinary upload widget params so only a logged-in admin can obtain
// a valid signature (the widget POSTs { paramsToSign } here and expects
// { signature } back).
export async function POST(request: Request) {
  try {
    await requireSession();
  } catch {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { paramsToSign } = await request.json();

  const signature = cloudinary.utils.api_sign_request(
    paramsToSign,
    process.env.CLOUDINARY_API_SECRET as string,
  );

  return NextResponse.json({ signature });
}
