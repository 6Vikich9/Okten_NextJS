import React from 'react';
import {Metadata} from "next";
import {getOne, User} from "@/lib/api";

 export const generateMetadata = async ({params}: { params: { id: string } }): Promise<Metadata> =>
 {
     const {id} = await params;
     const user = await getOne<User>("users", id);

     return {
         title: `${user?.name}`,
     }
 }
type Props = { children: React.ReactNode }
const UserLayout = ({children}: Props) =>
{
    return (
        <>
            {children}
        </>
    );
};

export default UserLayout;