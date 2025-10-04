"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export function LoginForm() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const router = useRouter();

    const validateCredentials = (username: string, password: string) => {
        // Dummy validation logic
        return username === "user" && password === "pass";
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateCredentials(username, password)) {
            router.push("/dashboard");
        } else {
            alert("Invalid credentials");
        }
    };

    return (
        <form onSubmit={handleSubmit} className="max-w-sm mx-auto p-4 border rounded">
            <input
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full mb-2 p-2 border rounded"
                required
                />
            <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full mb-4 p-2 border rounded"
                required
                />
            <button type="submit" className="w-full p-2 bg-blue-500 text-white rounded">
                Login
            </button>
        </form>
    );
}