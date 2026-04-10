"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Icons } from "@/components/icons";
import Link from "next/link";
import { CheckCircle } from "lucide-react";

export default function SignupPage() {
  const [isSignedUp, setIsSignedUp] = useState(false);

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd have user creation logic here.
    // For this demo, we just simulate a successful signup.
    setIsSignedUp(true);
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        {isSignedUp ? (
          <>
            <CardHeader className="text-center">
              <div className="flex justify-center items-center mb-4">
                 <CheckCircle className="h-12 w-12 text-green-500" />
              </div>
              <CardTitle className="font-headline text-2xl">Registration Successful</CardTitle>
              <CardDescription>You have been added and can now log in.</CardDescription>
            </CardHeader>
            <CardContent className="flex justify-center">
              <Link href="/" passHref>
                <Button>Go to Login</Button>
              </Link>
            </CardContent>
          </>
        ) : (
          <>
            <CardHeader className="text-center">
              <div className="flex justify-center items-center mb-4">
                <Icons.logo className="h-8 w-8 text-primary" />
              </div>
              <CardTitle className="font-headline text-2xl">Create Teacher Account</CardTitle>
              <CardDescription>Enter your details below to register</CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSignup} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" type="text" placeholder="e.g. Jane Doe" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input id="email" type="email" placeholder="user@example.com" required />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="password">Password</Label>
                  <Input id="password" type="password" required />
                </div>
                <Button type="submit" className="w-full">
                  Create Account
                </Button>
              </form>
            </CardContent>
            <CardFooter className="flex justify-center text-sm pt-6">
              <Link href="/" className="hover:underline">
                Already have an account? Sign In
              </Link>
            </CardFooter>
          </>
        )}
      </Card>
    </div>
  );
}
