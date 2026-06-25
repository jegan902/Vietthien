import { useQuery, useQueryClient } from "@tanstack/react-query";
import {
  asyncGetItem,
  asyncGetList,
} from "@/setup/flexbiz-api-provider/coreFunction";
import { collection_name, staleTime ,type} from "@/types/projectConsts";
import footerKeys from "../queryKeys/footer";
import { cache } from "react";

export const fetchFooter = async (slug: string, locale = "vi") => {
  if (!slug) return null;

  try {
    const result = await asyncGetItem<any>({
      collection_name: collection_name.NEWS,
      options: {
        shared: true,
        condition: {
          slug: slug,
          ngon_ngu: locale,
        },
      },
    });
    return result?.[0] || null;
  } catch (error) {
    console.error("fetchFooter failed:", error);
    return null;
  }
};

export const useFetchFooter = (slug: string, locale = "vi") => {
  return useQuery({
    queryKey: footerKeys.detail(slug, locale),
    queryFn: () => fetchFooter(slug, locale),
    staleTime: staleTime.DEFAULT,
    enabled: !!slug,
  });
};

export const getFooterServer = cache(async (slug: string, locale = "vi") => {
  try {
    console.log("API_URL:", process.env.API_URL);   
    const result = await asyncGetItem<any>({
      collection_name: collection_name.NEWS,
      options: {
        shared: true,
        condition: {
          slug,
          ngon_ngu: locale,
        },
      },
    });

    return result?.[0] || null;
  } catch (error) {
    console.error("getFooterServer failed:", error);
    return null;
  }
});