"use server"

import { auth, currentUser } from '@clerk/nextjs/server'
import { productSchema } from './product-validation';
import z, { success } from 'zod';
import { db } from '@/db';
import { products } from '@/db/schema';
import { FormState } from '@/types';
import { eq, sql } from 'drizzle-orm';
import { revalidatePath } from 'next/cache';


export const addProductAction = async (prevState: FormState, formData: FormData) => {

    try {
        const { userId, orgId } = await auth();
        if (!userId) {
            return {
                success: false,
                message: "You must be signed in to submit a product.",
                errors: undefined
            }
        }

        if (!orgId) {
            return {
                success: false,
                message: "You must be a member of an organization to submit a product.",
                errors: undefined

            }

        }

        const user = await currentUser();
        const userEmail = user?.primaryEmailAddress?.emailAddress || "anonymous";

        // data
        const rawFormData = Object.fromEntries(formData.entries());

        //validate...that is data usi form me chahiye jo define kiya hai schema me

        // zod: tool... TS first schmea validation libraray

        const validatedData = productSchema.safeParse(rawFormData);

        if (!validatedData.success) {
            console.log(validatedData.error.flatten().fieldErrors);
            return {
                success: false,
                errors: validatedData.error.flatten().fieldErrors,
                message: "Invalid data",
            };
        }

        const { name, slug, tagline, description, websiteUrl, tags } =
            validatedData.data;

        const tagsArray = tags ? tags.filter((tag) => typeof tag === "string") : [];

        await db.insert(products).values({
            name,
            slug,
            tagline,
            description,
            websiteUrl,
            tags: tagsArray,
            status: "pending",
            submittedBy: userEmail,
            organizationId: orgId,
            userId,
        });

        return {
            success: true,
            errors: undefined,
            message: "Product added successfully",
        }


    } catch (error) {
        console.log(error);

        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: error.flatten().fieldErrors,
                message: "Validation failed. Please check the form.",
            };
        }

        return {
            success: false,
            errors: undefined,
            message: "failed to submit product"
        }




    }


}


export const upvoteProductAction = async (productId: number) => {
    try {
        const { userId, orgId } = await auth();
        if (!userId) {
            return {
                success: false,
                message: "You must be signed in to upvote a product."
            }
        }

        if (!orgId) {
            return {
                success: false,
                message: "You must be a member of an organization to upvote a product."
            }

        }

        await db
            .update(products)
            .set({ voteCount: sql`GREATEST(0,vote_count +1)` })
            .where(eq(products.id, productId));

        revalidatePath("/");

        return {
            success: true,
            message: "Product upvoted successfully",
        }

    } catch (error) {
        console.error(error);

        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: error.flatten().fieldErrors,
                message: "Validation failed. Please check the form.",
            };
        }

        return {
            success: false,
            message: "Failed to upvote product",
            voteCount: 0,
        };
    }
}


export const downvoteProductAction = async (productId: number) => {
    try {
        const { userId, orgId } = await auth();
        if (!userId) {
            return {
                success: false,
                message: "You must be signed in to upvote a product."
            }
        }

        if (!orgId) {
            return {
                success: false,
                message: "You must be a member of an organization to upvote a product."
            }

        }

        await db
            .update(products)
            .set({ voteCount: sql`GREATEST(0,vote_count-1)`, })
            .where(eq(products.id, productId));

        revalidatePath("/");

        return {
            success: true,
            message: "Product downvoted successfully",
        }


    } catch (error) {
        console.error(error);

        if (error instanceof z.ZodError) {
            return {
                success: false,
                errors: error.flatten().fieldErrors,
                message: "Validation failed. Please check the form.",
            };
        }

        return {
            success: false,
            message: "Failed to downvote product",
            voteCount: 0,
        };
    }
}
