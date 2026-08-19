import Link from "next/link";
import type { ComponentProps } from "react";
import { NavigationIndicatorPortal } from "./navigation-indicator-portal";

type DemoLinkProps = Omit<ComponentProps<typeof Link>, "prefetch">;

export function DemoLink({ children, ...props }: DemoLinkProps) {
  return (
    <Link {...props} prefetch={false}>
      {children}
      <NavigationIndicatorPortal />
    </Link>
  );
}
