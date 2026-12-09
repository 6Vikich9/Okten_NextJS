"use client";

import Form from "next/form";
import { useActionState } from "react";
import { createCarAction } from "@/server_actions/carActions";
import { CAR_LIMITS, type CarFormState } from "@/types/car";

const initialState: CarFormState = {};

export default function CarForm()
{
    const [state, formAction, pending] = useActionState(createCarAction, initialState);

    return (
        <Form action={formAction} className="form">
            <label>
                Brand
                <input
                    name="brand"
                    maxLength={CAR_LIMITS.brand.max}
                    defaultValue={state.values?.brand}
                />
                {state.errors?.brand && <span className="error">{state.errors.brand}</span>}
            </label>

            <label>
                Price
                <input
                    name="price"
                    type="number"
                    min={CAR_LIMITS.price.min}
                    max={CAR_LIMITS.price.max}
                    defaultValue={state.values?.price}
                />
                {state.errors?.price && <span className="error">{state.errors.price}</span>}
            </label>

            <label>
                Year
                <input
                    name="year"
                    type="number"
                    min={CAR_LIMITS.year.min}
                    max={CAR_LIMITS.year.max}
                    defaultValue={state.values?.year}
                />
                {state.errors?.year && <span className="error">{state.errors.year}</span>}
            </label>

            {state.message && <p className="error">{state.message}</p>}

            <button type="submit" disabled={pending} className="btn">
                {pending ? "Saving..." : "Create"}
            </button>
        </Form>
    );
}
