"use server";
import { getServerSession } from "next-auth";
import { authOptions } from "../auth";
import prisma from "@repo/db/client";

export async function createOnRampTransaction(
  amount: number,
  provider: string
) {
  // Get the server session to check if the user id
  const session = await getServerSession(authOptions);
  const userId = session?.user.id;
  const token = Math.random().toString();
  if (!userId) {
    return {
      message: "You are not logged in",
      status: 403,
    };
  }
  
  await prisma.onRampTransaction.create({
    data: {
      userId: Number(userId),
      amount: amount,
      status: "Processing",
      startTime: new Date(),
      provider,
      token: token,
    },
  });

  return {
    message: "on ramp Transaction created successfully",
  };
}
