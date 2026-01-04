"use client";

import Image from "next/image";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function AuthNavbar() {
  const pathname = usePathname();
  const isSignInPath = pathname === "/sign-in";
  return (
    <nav className="flex  items-center justify-between">
      <Link href={"/"}>
        <Image
          src={"/logo.svg"}
          alt="logo"
          width={400}
          height={200}
          className="h-auto w-auto"
          loading="eager"
        />
      </Link>
      <Button asChild variant={"outline"} size={"lg"}>
        <Link href={isSignInPath ? "/sign-up" : "/sign-in"}>
          {isSignInPath ? "Sign Up" : "Login"}
        </Link>
      </Button>
    </nav>
  );
}
