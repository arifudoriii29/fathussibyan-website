import Link from "next/link";
import type { ComponentProps } from "react";
import { isExternal } from "@/lib/site";

type Props = Omit<ComponentProps<"a">, "href"> & { href: string };

/** Link internal memakai next/link; link luar dibuka di tab baru dengan aman. */
export function SmartLink({ href, children, ...rest }: Props) {
  if (isExternal(href)) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" {...rest}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} {...rest}>
      {children}
    </Link>
  );
}
