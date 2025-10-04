"use client";

import {signOut} from "next-auth/react";

export function SignOutButton() {
    
    return (
        <button onClick={() => signOut()} className="mt-4 p-2 bg-red-500 text-white rounded">
            Sign Out
        </button>
    );
}