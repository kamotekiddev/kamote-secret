import bcrypt from "bcrypt";
import { NextResponse } from "next/server";
import getCurrentUser from "@/libs/getCurrentUser";
import prismadb from "@/libs/prismadb";
import { toPublicUser } from "@/libs/publicUser";

export async function GET(req: Request) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser?.id)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    return NextResponse.json({ currentUser: toPublicUser(currentUser) });
  } catch (error) {
    return NextResponse.json({ message: "Internal Server Error", error });
  }
}

export async function PUT(req: Request) {
  try {
    const { secretKey } = await req.json();
    const currentUser = await getCurrentUser();

    if (!currentUser?.id)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    if (!secretKey)
      return NextResponse.json({ message: "Invalid Data" }, { status: 400 });

    // The phrase is the key every secret is encrypted with, so it is set once: replacing it
    // would leave existing secrets undecryptable.
    if (currentUser.secretKey)
      return NextResponse.json(
        { message: "Your secret phrase is already set and can't be changed." },
        { status: 409 }
      );

    const encryptedSecretKey = await bcrypt.hash(secretKey, 12);

    // Only write while it is still empty, so two simultaneous requests can't both win.
    const { count } = await prismadb.user.updateMany({
      where: { id: currentUser.id, secretKey: null },
      data: { secretKey: encryptedSecretKey },
    });
    if (!count)
      return NextResponse.json(
        { message: "Your secret phrase is already set and can't be changed." },
        { status: 409 }
      );

    return NextResponse.json({ message: "Your secret phrase is set." });
  } catch (error) {
    return NextResponse.json({ message: "Internal Server Error", error });
  }
}
