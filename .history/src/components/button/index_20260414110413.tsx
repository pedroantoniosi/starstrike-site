import React from "react";

type btnProps = {
  children: React.ReactNode;
};

export default function button({ children }: btnProps) {
  return (
    <>
      <button className="bg-primary text-black">{children}</button>
    </>
  );
}
