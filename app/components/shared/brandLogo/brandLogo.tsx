import React from "react";
import { Link } from "react-router";
import { Heading2, Heading4 } from "~/components/ui/typography";

type Props = {
  className?: string;
};

const BrandLogo = ({ className }: Props) => {
  return (
    <Link to="/" className="inline-block">
      <Heading4
        className={`!text-2xl !font-[700] text-gray-800 ${className ?? ""}`}
      >
        ⚡ZapTasks
      </Heading4>
    </Link>
  );
};

export default BrandLogo;
