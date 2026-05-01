import { PropsWithChildren } from "react";

interface ContainerProps extends PropsWithChildren {
  className?: string;
}

export const Container = ({ children, className = "" }: ContainerProps) => (
  <div className={`container ${className}`.trim()}>{children}</div>
);
