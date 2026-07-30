import { cn } from "@/lib/utils";

type Props = {
  children: React.ReactNode;
  size?: "lg" | "md";
  as?: "h1" | "h2";
};

export default function SectionHeading({
  children,
  size = "md",
  as: Tag = "h2",
}: Props) {
  return (
    <Tag
      className={cn(
        "mb-6 text-center font-medium text-zinc-700",
        size === "lg" ? "text-2xl md:text-3xl" : "text-xl md:text-3xl",
      )}
    >
      {children}
    </Tag>
  );
}
