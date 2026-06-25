import { flattenObj } from "@/utils/lodash";

const sort = {
  date_created: -1,
};

const bannersKeys = {
  all: [{ scope: "ecombanners", limit: 100, sort }],
  count: (options: any) => [
    {
      scope: "ecombanners",
      type: "count",
      ...flattenObj(options || {}),
    },
  ],
  list: (vi_tri: string) => [
    {
      scope: "ecombanners",
      type: "list",
      vi_tri,
    },
  ],
  detail: (_id: string) => [{ scope: "ecombanners", type: "detail", _id }],
};

export default bannersKeys;
