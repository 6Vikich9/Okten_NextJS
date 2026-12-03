import React from "react";
import type { Metadata } from "next";
import { getOne, type Post, type User } from "@/lib/api";

export const generateMetadata = async ({params,}: {params: Promise<{ id: string }>; }): Promise<Metadata> =>
{
    const { id } = await params;

    const post = await getOne<Post>("posts", id);
    if (!post)
    {
        return { title: "Post not found" };
    }

    const user = await getOne<User>("users", String(post.userId));

    return {
        title: `Post ${user?.name}`
    };
};

type Props = { children: React.ReactNode };

const PostLayout = ({ children }: Props) =>
{
    return <>
        {children}
    </>;
};

export default PostLayout;