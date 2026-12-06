import type { DetailedHTMLProps, HtmlHTMLAttributes, ReactNode } from "react";

export interface Props extends DetailedHTMLProps<
  HtmlHTMLAttributes<HTMLDivElement>,
  HTMLDivElement
> {
  placeholder?: string;
  value?: string;
  type?: string;
  icon?: ReactNode;
}
