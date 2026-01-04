import { client } from "@/lib/api-rpc";

export default async function TestComponent() {
  const response = await client.api.hello.$get();
  const data = await response.json();
  return <div>{JSON.stringify(data)}</div>;
}
