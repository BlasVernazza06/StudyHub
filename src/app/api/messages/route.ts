import { NextResponse } from "next/server";
import { pusherServer } from "@/lib/pusher/pusher-server";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(req: Request) {
  const session = await auth.api.getSession({ headers: await req.headers });
  if (!session?.user) return NextResponse.json({ error: "No autorizado" }, { status: 401 });

  const { receiverId, content } = await req.json();
  if (!receiverId || !content) return NextResponse.json({ error: "Datos faltantes" }, { status: 400 });

  // Guardar mensaje en la base de datos
  const message = await prisma.message.create({
    data: {
      content,
      senderId: session.user.id,
      receiverId,
    },
  });

  // Canal único entre los 2 usuarios
  const channelName = [session.user.id, receiverId].sort().join("_");

  // Emitir el mensaje en tiempo real
  await pusherServer.trigger(channelName, "new-message", message);

  return NextResponse.json(message);
}
