import React from "react";

export default function Container({
  children,
  fluid = false,
  ...style
}: {
  children: React.ReactNode;
  fluid?: boolean;
  [key: string]: any;
}) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth: fluid ? 1440 : 1140,
        marginLeft: "auto",
        marginRight: "auto",
        paddingLeft: 16,
        paddingRight: 16,
        ...style,
      }}
    >
      {children}
    </div>
  );
}
