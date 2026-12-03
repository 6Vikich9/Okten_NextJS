import {cacheLife} from "next/cache";

const BASE = "https://jsonplaceholder.typicode.com";

export type User =
{
    id: number;
    name: string;
    username: string;
    email: string;
    phone: string;
    website: string;
    address: { street: string; suite: string; city: string; zipcode: string };
    company: { name: string; catchPhrase: string };
};

export type Post = { id: number; userId: number; title: string; body: string };

export type Comment =
{
    id: number;
    postId: number;
    name: string;
    email: string;
    body: string;
};

export async function getAll<T>(resource: "users" | "posts" | "comments"): Promise<T[]>
{
    "use cache";
    cacheLife("minutes");

    const res = await fetch(`${BASE}/${resource}`);
    if (!res.ok) throw new Error(`Не вдалося завантажити ${resource}`);
    return res.json();
}

export async function getOne<T>(resource: "users" | "posts" | "comments", id: string): Promise<T | null>
{
    "use cache";
    cacheLife("minutes");

    const res = await fetch(`${BASE}/${resource}/${id}`);
    if (res.status === 404) return null;
    if (!res.ok) throw new Error(`Не вдалося завантажити ${resource}/${id}`);
    const data = await res.json();
    return Object.keys(data).length ? data : null;
}