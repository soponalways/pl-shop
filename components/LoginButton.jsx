"use client"
import { useSession, signOut } from "next-auth/react"
import { redirect } from "next/navigation";

export default function Login_button({ classes }) {
    const { data: session } = useSession(); 
    console.log("user Session ", session)
    if (session) {
        return (
            <>
                <span className="lg:mr-4">Welcome {session.user.name} </span><br />
                <button className={classes} onClick={() => signOut()}>Sign out</button>
            </>
        )
    }
    return (
        <>
            <span className="lg:mr-4">Not signed in</span> <br />
            <button className={classes} onClick={() => redirect('/login')}>Sign in</button>
        </>
    )
}