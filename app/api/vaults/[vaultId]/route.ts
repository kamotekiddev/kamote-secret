import { NextResponse } from "next/server";

import prismadb from "@/libs/prismadb";
import getCurrentUser from "@/libs/getCurrentUser";
import findOwnedVault from "@/libs/findOwnedVault";

const notFound = () =>
  NextResponse.json({ message: "Vault not found" }, { status: 404 });

interface Params {
  params: { vaultId: string };
}

export async function GET(req: Request, { params }: Params) {
  try {
    const user = await getCurrentUser();
    const id = params.vaultId;

    if (!user?.id)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (!id)
      return NextResponse.json({ message: "Invalid Data" }, { status: 400 });

    const vault = await prismadb.vault.findFirst({
      where: { id, userId: user.id },
      include: { secrets: true },
    });
    if (!vault) return notFound();

    return NextResponse.json(vault);
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: Params) {
  try {
    const user = await getCurrentUser();
    const id = params.vaultId;

    if (!user?.id)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (!id)
      return NextResponse.json({ message: "Invalid Data" }, { status: 400 });

    if (!(await findOwnedVault(id, user.id))) return notFound();

    // Secret rows block a plain vault delete (ON DELETE RESTRICT), so remove them first, atomically.
    const [, deletedVault] = await prismadb.$transaction([
      prismadb.secret.deleteMany({ where: { vaultId: id } }),
      prismadb.vault.delete({ where: { id } }),
    ]);

    return NextResponse.json({
      message: "Vault deleted successfully",
      vault: deletedVault,
    });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: Params) {
  try {
    const user = await getCurrentUser();
    const body = await req.json();
    const id = params.vaultId;
    const { name } = body;

    if (!user?.id)
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    if (!id)
      return NextResponse.json({ message: "Invalid Data" }, { status: 400 });

    if (!(await findOwnedVault(id, user.id))) return notFound();

    const updatedVault = await prismadb.vault.update({
      where: { id },
      data: {
        name,
      },
    });

    return NextResponse.json({
      message: "Vault updated successfully",
      vault: updatedVault,
    });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}
