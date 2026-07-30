import { Link } from "@tanstack/react-router";
import type { ComponentProps } from "react";

type Props = Omit<ComponentProps<typeof Link>, "to"> & { to: string };

/** Link wrapper that accepts plain string paths from data modules. */
export function CivicLink({ to, ...rest }: Props) {
  return <Link to={to as never} {...rest} />;
}
