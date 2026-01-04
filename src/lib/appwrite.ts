import "server-only"
import { Client, Account } from "node-appwrite";
import { envConfig } from "./config";

export async function createAdminClient() {
  const client = new Client()
    .setEndpoint(envConfig.NEXT_PUBLIC_APPWRITE_ENDPOINT)
    .setProject(envConfig.NEXT_PUBLIC_APPWRITE_PROJECT)
    .setKey(envConfig.NEXT_APPWRITE_KEY);

  return {
    get account() {
      return new Account(client);
    },
  };
}
