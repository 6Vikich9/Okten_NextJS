import Link from "next/link";
import { getAll, type Post } from "@/lib/api";

export default async function PostsPage()
{
    const posts = await getAll<Post>("posts");
    return (
        <>
            <h1>Posts</h1>
            <ul>
                {posts.map((p) => (
                    <li key={p.id}>
                        <Link href={`/posts/${p.id}`}>{p.title}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}