import Link from "next/link";
import { getAll, type Comment } from "@/lib/api";

export default async function CommentsPage()
{
    const comments = await getAll<Comment>("comments");
    return (
        <>
            <h1>Comments</h1>
            <ul>
                {comments.map((c) => (
                    <li key={c.id}>
                        <Link href={`/comments/${c.id}`}>{c.name}</Link>
                    </li>
                ))}
            </ul>
        </>
    );
}