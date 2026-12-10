"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { joiResolver } from "@hookform/resolvers/joi";
import { createCarAction } from "@/server_actions/carActions";
import { carSchema } from "@/schemas/car.schema";
import { CAR_LIMITS, type CarCreate } from "@/types/car";

export default function CarForm()
{
    const
    {
        register,
        handleSubmit,
        setError,
        formState: { errors, isValid },
    } = useForm<CarCreate>(
    {
        resolver: joiResolver(carSchema),
        mode: "onTouched",
    });

    const [serverError, setServerError] = useState<string>();
    const [pending, startTransition] = useTransition();

    const onSubmit = (data: CarCreate) =>
    {
        setServerError(undefined);

        startTransition(async () =>
        {
            const result = await createCarAction(data);

            if (result?.errors)
            {
                for (const [field, message] of Object.entries(result.errors))
                {
                    setError(field as keyof CarCreate, { message });
                }
            }
            if (result?.message)
            {
                setServerError(result.message);
            }
        });
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="form" noValidate>
            <label>
                Brand
                <input
                    maxLength={CAR_LIMITS.brand.max}
                    {...register("brand")}
                />
                {errors.brand && <span className="error">{errors.brand.message}</span>}
            </label>

            <label>
                Price
                <input
                    type="number"
                    {...register("price", { valueAsNumber: true })}
                />
                {errors.price && <span className="error">{errors.price.message}</span>}
            </label>

            <label>
                Year
                <input
                    type="number"
                    {...register("year", { valueAsNumber: true })}
                />
                {errors.year && <span className="error">{errors.year.message}</span>}
            </label>

            {serverError && <p className="error">{serverError}</p>}

            <button type="submit" disabled={pending || !isValid} className="btn">
                {pending ? "Saving..." : "Create"}
            </button>
        </form>
    );
}
