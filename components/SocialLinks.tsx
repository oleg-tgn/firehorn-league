import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

type Props = {
  size?: number;
  color?: "light" | "dark";
  className?: string;
};

const colorClasses = {
  light: "text-white",
  dark: "text-zinc-600",
};

export default function SocialLinks({
  size = 24,
  color = "light",
  className,
}: Props) {
  return (
    <ul className={cn("flex list-none items-center gap-8", className)}>
      {socials.map((social) => (
        <li key={social.label}>
          <a
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            className={cn(
              "flex items-center transition-colors duration-300 hover:text-red-700",
              colorClasses[color],
            )}
          >
            <social.icon size={size} />
          </a>
        </li>
      ))}
    </ul>
  );
}
