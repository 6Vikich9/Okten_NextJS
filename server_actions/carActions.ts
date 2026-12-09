"use server";

import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createCar } from "@/services/cars.service";
import { CAR_LIMITS, type CarFormState } from "@/types/car";

export async function createCarAction(_prev: CarFormState, formData: FormData): Promise<CarFormState>
{
    const values =
    {
        brand: String(formData.get("brand") ?? "").trim(),
        price: String(formData.get("price") ?? ""),
        year: String(formData.get("year") ?? ""),
    };

    const errors: NonNullable<CarFormState["errors"]> = {};
    const { brand, price, year } = CAR_LIMITS;

    if (!brand.pattern.test(values.brand))
    {
        errors.brand = `Only letters from ${brand.min} to ${brand.max} characters`;
    }

    const p = Number(values.price);
    if (values.price === "" || !Number.isInteger(p) || p < price.min || p > price.max)
    {
        errors.price = `Number from ${price.min} to ${price.max}`;
    }

    const y = Number(values.year);
    if (values.year === "" || !Number.isInteger(y) || y < year.min || y > year.max)
    {
        errors.year = `Number from ${year.min} to ${year.max}`;
    }

    if (Object.keys(errors).length > 0)
    {
        return { errors, values };
    }

    try
    {
        await createCar({ brand: values.brand, price: p, year: y });
    }
    catch (e)
    {
        return{
            message: e instanceof Error ? e.message : "Unknown error",
            values,
        };
    }

    revalidatePath("/cars");
    redirect("/cars");
}
