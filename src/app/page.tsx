"use client";

import { useRouter } from "next/navigation";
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

export default function LoginPage() {
  const router = useRouter();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // In a real app, you'd have authentication logic here.
    // For this demo, we'll just redirect to the dashboard.
    router.push("/dashboard");
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-background">
      <Card className="w-full max-w-sm">
        <CardHeader className="text-center">
          <div className="flex justify-center items-center mb-4">
             <Icons.logo className="h-8 w-8 text-primary" />
          </div>
          <CardTitle className="font-headline text-2xl">Angus Fraser International College</CardTitle>
          <CardDescription>Enter your credentials to access your dashboard</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" placeholder="user@example.com" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" required />
            </div>
             <Button type="submit" className="w-full">
              Sign In
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex flex-col items-center justify-center gap-3 pt-4 text-sm">
          <div className="text-xs flex gap-4">
            <Link href="/signup" className="hover:underline">
                New teacher? Create account
            </Link>
            <Link href="#" className="hover:underline text-muted-foreground">
                Forgot password?
            </Link>
          </div>
          <div className="w-full border-t mt-2 pt-3">
            <Link href="/student/result" className="text-primary font-medium hover:underline text-xs w-full block text-center">
                Check your result as a student
            </Link>
          </div>
        </CardFooter>
      </Card>
    </div>
  );
}
