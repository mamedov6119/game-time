import { SignOutButton } from "@/components/signOutButton";
import { getServerSession } from "next-auth";
import { signOut } from "next-auth/react";
import { redirect } from "next/navigation";

export default async function Dashboard() {
    const session = await getServerSession();
    
    if (!session) return redirect("/");
    return (
        <div className="container mx-auto p-4">
            <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
            <p>Welcome to your dashboard! You have successfully logged in.</p>
            <SignOutButton />
        </div>
    );
}