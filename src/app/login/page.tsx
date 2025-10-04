import { signIn } from "next-auth/react";
import { GithubLoginButton } from "@/components/authButtons";
import { LoginForm } from "@/components/loginForm";
import { redirect } from "next/navigation";
import { getServerSession } from "next-auth";

export default async function LoginPage() {
    const session = await getServerSession();

    if (session) return redirect("/dashboard");
    
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4">
            <div className="flex flex-col gap-3">
                <LoginForm />
                <GithubLoginButton />
            </div>
        </main>
    );
}