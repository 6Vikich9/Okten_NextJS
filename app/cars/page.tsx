import { Suspense } from "react";
import Link from "next/link";
import { getCars } from "@/services/cars.service";
import CarCard from "@/components/CarCard";

async function CarsList()
{
    const cars = await getCars();

    if (cars.length === 0)
    {
        return <p className="muted">Add first car</p>;
    }

    return (
        <ul className="grid">
            {cars.map((car) => (
                <CarCard key={car.id} car={car} />
            ))}
        </ul>
    );
}

export default function CarsPage()
{
    return (
        <>
            <div className="toolbar">
                <h1>Cars</h1>
                <Link href="/cars/new" className="btn">Add car</Link>
            </div>

            <Suspense fallback={<p className="muted">Loading...</p>}>
                <CarsList />
            </Suspense>
        </>
    );
}