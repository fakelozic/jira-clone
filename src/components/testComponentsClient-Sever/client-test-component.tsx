"use client";

import { Button } from "@/components/ui/button";
import { client } from "@/lib/api-rpc";
import { useQuery } from "@tanstack/react-query";

export default function ClientTestComponent({
  children,
}: {
  children: React.ReactNode;
}) {
  const { isPending, error, data } = useQuery({
    queryKey: ["hello"],
    queryFn: async () => {
      // const response = await client.api.auth.login.$post();
      // return await response.json();
    },
  });
  return (
    <div className="flex gap-4">
      <Button variant={"default"}>primary</Button>
      <Button variant={"outline"}>outline</Button>
      <Button variant={"secondary"}>secondary</Button>
      {error ? (
        <div>error</div>
      ) : isPending ? (
        <div>...</div>
      ) : (
        <div>{JSON.stringify(data)}</div>
      )}
      {children}
      <Button variant={"ghost"}>ghost</Button>
      <Button variant={"destructive"}>destructive</Button>
    </div>
  );
}
