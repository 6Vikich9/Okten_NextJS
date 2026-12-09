import type { Car } from "@/types/car";

export default function CarCard({ car }: { car: Car })
{
    return (
        <li className="card">
            <h2>{car.brand}</h2>
            <p className="muted">{car.year} year</p>
            <p className="price">{car.price.toLocaleString("en-Eng")} $</p>
        </li>
    );
}
