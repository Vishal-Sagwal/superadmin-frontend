import type { GeneralQuery } from "@/types";
import { client } from "./client";

export const api = {
  get: async (url: string, queryParams?: GeneralQuery) => {
    const response = await client.get(url, {
      params: queryParams,
    });
    return response.data;
  },

  delete: async (url: string, id: string) => client.delete(`${url}/${id}`),

  edit: async <T>(url: string, payload: T) => client.post(url, payload),

  add: async <T>(url: string, payload: T) => client.post(url, payload),
};
