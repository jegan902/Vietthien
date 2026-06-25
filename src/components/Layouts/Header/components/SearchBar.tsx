import { useRouter, useParams, useSearchParams } from "next/navigation";
import React from "react";
import { dictionaries, Locale } from "@/utils/i18n";

export default function SearchBar() {
  const [searchTerms, setSearchTerms] = React.useState("");
  const router = useRouter();
  const params = useParams();
  const locale = (params?.locale as Locale) || "vi";
  const dict = dictionaries[locale]?.menu || dictionaries.vi.menu;

  const handleUpdate = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchTerms(e.target.value);
  };

  const checkKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      router.push(`/san-pham/tim-kiem?keyword=${searchTerms}`);
    }
  };

  return (
    <div>
      <input
        value={searchTerms}
        onChange={handleUpdate}
        onKeyDown={checkKeyPress}
        placeholder={dict.search.title}
      />
      <button
        style={{
          display: "flex",
          justifyContent: "flex-end",
          marginTop: "10px",
          marginLeft: "50px",
        }}
        onClick={() => {
          router.push(`/san-pham/tim-kiem?keyword=${searchTerms}`);
        }}
      >
        <span>{dict.search.title}</span>
      </button>
    </div>
  );
}
