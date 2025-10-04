import Link from "next/link";

export default function Home() {
    return (
        <main className="flex min-h-screen flex-col items-center justify-center p-4">
            <h1 className="text-4xl font-bold mb-4">Welcome to the App</h1>
            <Link href="/login" className="p-2 bg-blue-500 text-white rounded">
                Go to Login
            </Link>
        </main>
    );
}
