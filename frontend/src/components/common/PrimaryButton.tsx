import { PropsWithChildren } from "react";

interface PrimaryButtonProps extends PropsWithChildren {
  href?: string;
  variant?: "solid" | "ghost";
}

export const PrimaryButton = ({
  children,
  href = "#contact",
  variant = "solid",
}: PrimaryButtonProps) => (
  <a className={`button button--${variant}`} href={href}>
    {children}
  </a>
);
