"use client"
import React from 'react'
import { Button } from "@/components/ui/button"
import { Github } from "@/components/ui/github"
import {
    Card,
    CardAction,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
} from "@/components/ui/card"
import Link from "next/link"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

import { supabase } from '@/lib/supabaseServer'
import { useState } from 'react'

export default function Page() {
    const [loading, setLoading] = useState(false)


    async function HandleGithubLogin() {
        const { error } = await supabase.auth.signInWithOAuth({
            provider: "github" , 
            options: {
                redirectTo: "http://localhost:3000/dashboard/dashboard.jsx"
            }   
        })

        if (error) {
            alert(error.message)
        } else {
            alert("Login successful")
        }
    }

    async function HandleEmailLogin(e) {
        e.preventDefault()
        setLoading(true)

        const email = e.target.email.value
        const password = e.target.password.value

        const { error } = await supabase.auth.signInWithPassword({
            email: email,
            password: password
        })

        setLoading(false)

        if (error) {
            alert(error.message)
        } else {
            alert("Login successful")
        }
    }

    return (
        <div className="flex flex-row w-full h-screen">
            <div className="w-3/4 flex items-center justify-center">
                <Card className="w-full max-w-sm">
                    <CardHeader>
                        <CardTitle>Login to your account</CardTitle>
                        <CardDescription>
                            Enter your email below to login to your account
                        </CardDescription>
                        <CardAction>
                            <Button variant="link">
                                <Link href="/signup">Sign Up</Link>
                            </Button>
                        </CardAction>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={HandleEmailLogin}>
                            <div className="flex flex-col gap-6">
                                <div className="grid gap-2">
                                    <Label htmlFor="email">Email</Label>
                                    <Input
                                        id="email"
                                        name="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        required
                                    />
                                </div>
                                <div className="grid gap-2">
                                    <div className="flex items-center">
                                        <Label htmlFor="password">Password</Label>
                                        <a
                                            href="#"
                                            className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                                        >
                                            Forgot your password?
                                        </a>
                                    </div>
                                    <Input 
                                        id="password" 
                                        name="password"
                                        type="password" 
                                        required 
                                    />
                                </div>
                                <Button className="w-full" type="submit" disabled={loading} >
                                    {loading ? "Loading..." : "Login"} 
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                    <CardFooter className="flex-col gap-2">
                        <Button variant="outline" className="w-full" onClick={HandleGithubLogin}>
                            Login with GitHub
                            <Github />
                        </Button>
                    </CardFooter>
                </Card>
            </div>

            <img
                src="back.jpg"
                alt="background"
                className="w-1/2 h-full object-cover"
            />
        </div>
    );
}