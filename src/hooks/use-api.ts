import { client } from "@/api/client";
import { api } from "@/api/service";
import type { GeneralQuery } from "@/types";
import { useMutation, useQuery } from "@tanstack/react-query";
import type { AxiosResponse } from "axios";

type MutationParams = {
  onSuccess: (data: AxiosResponse) => void;
  onError: (error: unknown) => void;
  onSettled?: () => void;
};

export const useGetAllApi = <T>(
  url: string,
  cacheKey: string,
  queryParams?: GeneralQuery & T,
  enabled = true,
) => {
  // const { token } = useAuth();
  return useQuery({
    queryKey: [cacheKey, url, queryParams],
    queryFn: () => api.get(url, queryParams),
    enabled,
    retry: false,
  });
};

export const useDeleteApi = (url: string, params: MutationParams) => {
  return useMutation({
    ...params,
    mutationFn: (id: number) => client.delete(`${url}/${id}`),
  });
};

export const useAddApi = <T>(url: string, params: MutationParams) => {
  return useMutation({
    ...params,
    mutationFn: (newData: T) => client.post(url, newData),
  });
};

export const useEditApi = <T>(url: string, params: MutationParams) => {
  return useMutation({
    ...params,
    mutationFn: (updatedData: T) => client.patch(url, updatedData),
  });
};
