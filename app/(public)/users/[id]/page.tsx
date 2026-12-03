import { notFound } from "next/navigation";
import { getOne, type User } from "@/lib/api";

export default async function UserPage({ params }: { params: Promise<{ id: string }> })
{
    const { id } = await params;
    const user = await getOne<User>("users", id);
    if (!user) notFound();

    return (
        <>
            <h1>{user.name}</h1>
            <p>@{user.username}</p>
            <p>Email: {user.email}</p>
            <p>Phone: {user.phone}</p>
            <p>Site: {user.website}</p>
            <p>
                Address: {user.address.city}, {user.address.street}, {user.address.suite}
            </p>
            <p>Company: {user.company.name}</p>
        </>
    );
}