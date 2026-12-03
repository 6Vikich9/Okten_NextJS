"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const items =
[
    { href: "/users", label: "Users" },
    { href: "/posts", label: "Posts" },
    { href: "/comments", label: "Comments" },
];

export default function Menu()
{
    const pathname = usePathname();

    return (
        <nav>
            <ul>
                {items.map(({ href, label }) =>
                {
                    const isActive = pathname === href || pathname.startsWith(`${href}/`);
                    return (
                        <li key={href}>
                            <Link href={href} aria-current={isActive ? "page" : undefined}>
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}