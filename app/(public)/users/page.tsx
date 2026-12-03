import Link from "next/link";
import { getAll, type User } from "@/lib/api";

export default async function UsersPage()
{
    const users = await getAll<User>("users");
    return (
        <>
            <h1>Users</h1>
            <ul>
                {users.map((u) => (
                    <li key={u.id}>
                        <Link href={`/users/${u.id}`}>{u.name}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}