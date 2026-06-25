import { collection_name, type } from "@/types/projectConsts";
import { flattenObj } from "@/utils/lodash";

const sort = {
  date_created: -1,
};

const newsKeys = {
  all: [{ scope: collection_name.ECOM_PAGES, limit: 100, sort }],
  count: (options: any, locale = "vi") => [
    {
      scope: collection_name.ECOM_PAGES,
      type: type.COUNT,
      locale,
      ...flattenObj(options || {}),
    },
  ],
  list: (options: any, locale = "vi") => [
    {
      scope: collection_name.ECOM_PAGES,
      type: type.LIST,
      sort,
      locale,
      ...flattenObj(options || {}),
    },
  ],

  detail: (_id: any, locale = "vi") => [
    { scope: collection_name.ECOM_PAGES, type: type.DETAIL, _id, locale },
  ],
};

export default newsKeys;
