import { z } from "zod";

import { commonBookingSchema } from "./types";

export const ZDeleteBookingInputSchema = commonBookingSchema;

export type TDeleteBookingInputSchema = z.infer<typeof ZDeleteBookingInputSchema>;
