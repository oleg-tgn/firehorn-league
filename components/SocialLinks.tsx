import { socials } from "@/data/socials";
import { cn } from "@/lib/utils";

type Props = {
  color?: "light" | "dark";
};

const colorClasses = {
  light: "text-zinc-100",
  dark: "text-zinc-600",
};

export default function SocialLinks({ color = "light" }: Props) {
  return (
    <ul className="flex list-none items-center gap-5 sm:gap-8">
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
            <social.icon className="h-5 w-5 sm:h-6 sm:w-6" />
          </a>
        </li>
      ))}
    </ul>
  );
}
