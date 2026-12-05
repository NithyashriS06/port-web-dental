import Link from "next/link";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "ghost";

type CommonProps = {
  children: React.ReactNode;
  variant?: ButtonVariant;
  className?: string;
};

type LinkProps = CommonProps & {
  href: string;
  onClick?: React.MouseEventHandler<HTMLAnchorElement>;
  external?: boolean;
};

type NativeButtonProps = CommonProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-navy text-ivory hover:bg-navy-deep focus-visible:outline-navy border border-navy",
  secondary:
    "bg-transparent text-navy border border-navy/25 hover:border-navy/60 hover:bg-navy/[0.03]",
  ghost:
    "bg-transparent text-navy border border-transparent hover:bg-navy/[0.04] underline underline-offset-4 decoration-navy/30",
};

const baseStyles =
  "inline-flex items-center justify-center gap-2 rounded-full px-4 py-2 button-md transition-[color,background-color,border-color,transform,opacity] duration-200 ease-premium active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60";

export function Button(props: LinkProps | NativeButtonProps) {
  const variant = props.variant ?? "primary";
  const classes = cn(baseStyles, variantStyles[variant], props.className);

  if ("href" in props && props.href) {
    const { href, external, onClick, children } = props;
    if (external || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) {
      return (
        <a
          href={href}
          className={classes}
          onClick={onClick}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  const {
    children,
    className: _className,
    variant: _variant,
    ...rest
  } = props as NativeButtonProps;
  void _className;
  void _variant;
  return (
    <button className={classes} {...rest}>
      {children}
    </button>
  );
}
