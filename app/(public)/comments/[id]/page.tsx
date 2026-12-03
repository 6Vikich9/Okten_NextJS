import Link from "next/link";
import { notFound } from "next/navigation";
import { getOne, type Comment, type Post, type User } from "@/lib/api";

export default async function CommentPage({ params }: { params: Promise<{ id: string }> })
{
    const { id } = await params;

    const comment = await getOne<Comment>("comments", id);
    if (!comment) notFound();

    const post = await getOne<Post>("posts", String(comment.postId));
    const user = post ? await getOne<User>("users", String(post.userId)) : null;

    return (
        <>
            <h1>{comment.name}</h1>
            <p>{comment.email}</p>
            <p>{comment.body}</p>
            <p>
                By post <Link href={`/posts/${comment.postId}`}>{user?.name}</Link>
            </p>
        </>
    );
}