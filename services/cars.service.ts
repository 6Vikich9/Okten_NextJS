import "server-only";
import type { Car, CarCreate } from "@/types/car";

const API_URL = process.env.API_URL ?? "http://bigbird.space/carsAPI/v1";

export class ApiError extends Error
{
    constructor(public status: number, message: string)
    {
        super(message);
    }
}

export async function getCars(): Promise<Car[]>
{
    const res = await fetch(`${API_URL}/cars`, { cache: "no-store" });

    if (!res.ok)
    {
        throw new ApiError(res.status, `Cannot get the car (${res.status})`);
    }

    const data = await res.json();
    return Array.isArray(data) ? data : (data.results ?? []);
}

export async function createCar(payload: CarCreate): Promise<Car>
{
    const res = await fetch(`${API_URL}/cars`,
    {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        cache: "no-store",
    });

    if (!res.ok)
    {
        let details = `Error ${res.status}`;
        try
        {
            const body = await res.json();
            details = Object.entries(body)
                .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(", ") : v}`)
                .join("; ");
        } catch {}
        throw new ApiError(res.status, details);
    }

    return res.json();
}
