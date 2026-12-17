import { prisma } from "@calcom/prisma";
import { BookingStatus } from "@calcom/prisma/enums";
import { TRPCError } from "@trpc/server";
import type { TrpcSessionUser } from "../../../types";
import type { TDeleteBookingInputSchema } from "./delete.schema";
import type { BookingsProcedureContext } from "./util";

type DeleteBookingOptions = {
  ctx: {
    user: NonNullable<TrpcSessionUser>;
  } & BookingsProcedureContext;
  input: TDeleteBookingInputSchema;
};

export const deleteBookingHandler = async ({ ctx }: DeleteBookingOptions) => {
  if (ctx.booking.status !== BookingStatus.CANCELLED) {
    throw new TRPCError({
      code: "BAD_REQUEST",
      message: "Only cancelled bookings can be permanently deleted",
    });
  }

  await prisma.booking.delete({
    where: {
      id: ctx.booking.id,
    },
  });

  return { success: true };
};
