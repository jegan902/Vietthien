import { useQuery } from "@tanstack/react-query";
import { asyncGetList } from "@/setup/flexbiz-api-provider/coreFunction";

const DEFAULT_STALE_TIME = 3600000; // 1h

export const fetchListCity = async () => 
  await asyncGetList<any[]>({
    collection_name: "tinhthanh",
    options: {
      status: true,
      limit: 100,
    },
  });

export const useFetchListCity = () => useQuery({
  queryKey: ["cities"],
  queryFn: () => fetchListCity(),
  staleTime: DEFAULT_STALE_TIME,
});

export const fetchListDistrict = async (cityName: string) => 
  await asyncGetList<any[]>({
    collection_name: "quanhuyen",
    options: {
      status: true,
      condition: {
        ten_tinh_thanh: cityName,
      },
      limit: 100,
    },
  });

export const useFetchListDistrict = (cityName: string) => useQuery({
  queryKey: ["districts", cityName],
  queryFn: () => fetchListDistrict(cityName),
  enabled: !!cityName,
  staleTime: DEFAULT_STALE_TIME,
});
