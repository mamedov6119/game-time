"use client";

import { signIn } from "next-auth/react";

export function GithubLoginButton() {
    const handleClick = () => {
        signIn("github");
    };

    return (
        <button onClick={handleClick} className="w-full p-2 bg-gray-800 text-white rounded">
            Sign in with GitHub
        </button>
    );
}