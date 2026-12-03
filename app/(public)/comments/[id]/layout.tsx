import React from "react";
import type { Metadata } from "next";
import { getOne, type Comment, type Post, type User } from "@/lib/api";

export const generateMetadata = async ({params,}: {params: Promise<{ id: string }>;}): Promise<Metadata> =>
{
    const { id } = await params;

    const comment = await getOne<Comment>("comments", id);
    if (!comment)
    {
        return { title: "Comment not found" };
    }

    const post = await getOne<Post>("posts", String(comment.postId));
    const user = post ? await getOne<User>("users", String(post.userId)) : null;

    return{
        title: `Comment by post ${user?.name}`
    };
};

type Props = { children: React.ReactNode };

const CommentLayout = ({ children }: Props) =>
{
    return (
        <div>
            {children}
        </div>
    );
};

export default CommentLayout;