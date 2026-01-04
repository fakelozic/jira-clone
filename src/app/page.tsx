import Link from "next/link";

export default function Home() {
  return (
    <div className="flex gap-4">
      <Link href={"/sign-in"}>Sign In</Link>
      <Link href={"/sign-up"}>Sign Up</Link>
    </div>
  );
}
