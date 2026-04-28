import Link from "next/link";
import Image from "next/image";
import React from "react";
import { logo } from "@/images";
import { cn } from "@/lib/utils";

const Logo = ({ className }: { className?: string }) => {
  return (
    <Link href={"/"}>
      <Image src={logo} alt="logo" className={cn("w-42", className)} />
    </Link>
  );
};

export default Logo;
