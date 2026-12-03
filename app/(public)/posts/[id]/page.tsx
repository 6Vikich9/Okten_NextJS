import Link from "next/link";
import { notFound } from "next/navigation";
import {getOne, type Post, User} from "@/lib/api";

export default async function PostPage({ params }: { params: Promise<{ id: string }> })
{
    const { id } = await params;
    const post = await getOne<Post>("posts", id);
    if (!post) notFound();

    const user = await getOne<User>("users", String(post.userId));

    return (
        <>
            <h1>{post.title}</h1>
            <p>{post.body}</p>
            <p>Author: <Link href={`/users/${post.userId}`}>{user ? user.name : `user #${post.userId}`}</Link> </p>
        </>
    );
}