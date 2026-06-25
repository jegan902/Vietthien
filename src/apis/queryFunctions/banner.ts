import { useQuery, useQueryClient } from "@tanstack/react-query";
import { useParams } from "next/navigation";
import { useEffect } from "react";

import { collection_name, vi_tri } from "@/types/projectConsts";
import { asyncGetList } from "@/setup/flexbiz-api-provider/coreFunction";
import { envConfig } from "@/setup/consts";
import bannersKeys from "../queryKeys/bannersKeys";

type Banner = {
  _id: string;
  hinh_anh: any;
  ten_banner: string | undefined;
};

const DEFAULT_STALE_TIME = 60000 * 5;

export const DEFAULT_BANNER_OPTIONS = {
  sort: {
    stt: 1,
  },
  limit: 10,
  condition: {
    status: true,
    shared: true,
  },
};

export const HOME_BANNER_OPTIONS = {
  ...DEFAULT_BANNER_OPTIONS,
  condition: {
    ...DEFAULT_BANNER_OPTIONS.condition,
    vi_tri: vi_tri.HOME_TOP_SLIDERS_MTA,
  },
};

type BannerOptions = {
  sort?: Record<string, any>;
  limit?: number;
  condition?: Record<string, any>;
  [key: string]: any;
};

export const fetchBanners = async (
  options: BannerOptions = {}
): Promise<Banner[]> => {
  return asyncGetList({
    collection_name: collection_name.ECOM_BANNERS,
    options,
    access_token: envConfig.PUBLIC_TOKEN,
  });
};

export const useFetchBanners = (options: BannerOptions = {}) => {
  const queryClient = useQueryClient();
  const params = useParams();
  const locale = (params?.locale as string) || "vi";

  const mergeOptions = {
    ...options,
    condition: {
      vi_tri: vi_tri.HOME_TOP_SLIDERS_MTA,
      ...options?.condition,
      ngon_ngu: locale,
    },
  };

  const queryResult = useQuery<Banner[], Error>({
    queryKey: bannersKeys.list(JSON.stringify(mergeOptions)),
    queryFn: () => fetchBanners(mergeOptions),
    enabled: !!mergeOptions.condition?.vi_tri,
    staleTime: DEFAULT_STALE_TIME,
  });

  useEffect(() => {
    if (Array.isArray(queryResult.data)) {
      queryResult.data.forEach((banner) => {
        queryClient.setQueryData(bannersKeys.detail(banner._id), banner);
      });
    }
  }, [queryResult.data, queryClient]);

  return queryResult;
};
