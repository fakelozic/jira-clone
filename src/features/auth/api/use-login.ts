import { useMutation } from "@tanstack/react-query";
import { InferRequestType, InferResponseType } from "hono";
import { client } from "@/lib/api-rpc";

export type ResponseType = InferResponseType<
  (typeof client.api.auth.login)["$post"]
>;
type RequestType = InferRequestType<(typeof client.api.auth.login)["$post"]>;

export const useLogin = () => {
  const mutation = useMutation<ResponseType, Error, RequestType>({
    mutationFn: async ({ json }) => {
      const response = await client.api.auth.login.$post({ json });
      // Manually throw if the status is not 2xx
      if (!response.ok) {
        throw new Error("Failed to login");
      }
      return await response.json();
    },
  });
  return mutation;
};
