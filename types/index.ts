import { products } from "@/db/schema";
import { InferSelectModel } from "drizzle-orm";

export type FormState = {
    success: boolean;
    message: string;
    errors?: Record<string, string[]>;
}


export type ProductType = InferSelectModel<typeof products>;
