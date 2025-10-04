import { NextAuthOptions, User, getServerSession } from "next-auth";
// import { useSession } from "next-auth/react";
// import { redirect, useRouter } from "next/navigation";


import Credentials from "next-auth/providers/credentials";
import GithubProvider from "next-auth/providers/github";
import Steam from 'next-auth-steam';
import { NextRequest } from "next/server";

export const authOptions: NextAuthOptions = {
    providers: [
        Credentials({
            name: "Sign In",
            credentials: {
                username: { label: "Username", type: "text", placeholder: "user" },
                password: { label: "Password", type: "password"},
            },
            async authorize(credentials) {
                if (!credentials || !credentials.username || !credentials.password) {
                    return null;
                }

                const dbUser = {
                    id: "1",
                    name: "user",
                    password: "pass",
                };

                if (credentials.username === dbUser.name && credentials.password === dbUser.password) {
                    return { id: dbUser.id, name: dbUser.name } as User;
                } 
                
                return null;
            },
        }),
        GithubProvider({
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        }),
        
    ],
};

// export async function loginIsRequiredServer() {
//     const session = await getServerSession(authOptions);
//     if (!session) return redirect("/");
// }

// export function loginIsRequiredClient() {
//     if (typeof window === "undefined") return;

//     const session = useSession();
//     const router = useRouter();
//     if (!session) router.push("/");
// }