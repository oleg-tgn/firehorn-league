import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

type Props = {
  color?: "light" | "dark";
  variant?: "horizontal" | "vertical";
};

const colorClasses = {
  light: "text-zinc-100",
  dark: "text-zinc-600",
};

export default function SocialLinks({
  color = "light",
  variant = "horizontal",
}: Props) {
  const vertical = variant === "vertical";

  return (
    <ul
      className={cn(
        "flex list-none",
        vertical ? "flex-col items-start gap-4" : "items-center gap-5 sm:gap-8",
      )}
    >
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className={cn(
              "flex items-center gap-3 transition-colors duration-300 hover:text-nav-active",
              colorClasses[color],
            )}
          >
            <social.icon className="h-5 w-5 shrink-0 sm:h-6 sm:w-6" />
            {vertical && <span className="text-base">{social.label}</span>}
          </a>
        </li>
      ))}
    </ul>
  );
}
