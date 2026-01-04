import { AuthNavbar } from "@/features/auth/components/auth-navbar";

export default function AuthLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <main className="bg-neutral-100 dark:bg-neutral-800 min-h-screen">
      <div className="mx-auto max-w-screen-2xl p-4">
        <AuthNavbar />
        <div className="flex flex-col items-center justify-center pt-4 md:pt-14">
          {children}
        </div>
      </div>
    </main>
  );
}
