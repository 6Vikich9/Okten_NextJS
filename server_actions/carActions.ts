"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createCar } from "@/services/cars.service";
import { carSchema } from "@/schemas/car.schema";
import type { CarActionResult, CarCreate, CarField } from "@/types/car";

export async function createCarAction(input: CarCreate): Promise<CarActionResult>
{
    const { error, value } = carSchema.validate(input, { abortEarly: false });

    if (error)
    {
        const errors: NonNullable<CarActionResult["errors"]> = {};
        for (const d of error.details)
        {
            const field = d.path[0] as CarField;
            errors[field] ??= d.message;
        }
        return { errors };
    }

    try
    {
        await createCar(value);
    }
    catch (e)
    {
        return { message: e instanceof Error ? e.message : "Unknown error" };
    }

    revalidatePath("/cars");
    redirect("/cars");
}
