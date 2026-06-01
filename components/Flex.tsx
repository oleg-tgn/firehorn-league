type JustifyContent = "flex-start" | "flex-end" | "center" | "space-between";
type AlignItems = "flex-start" | "flex-end" | "center" | "stretch";

type Props = {
  children: React.ReactNode;
  direction?: "row" | "column";
  justify?: JustifyContent;
  align?: AlignItems;
  gap?: number;
};

export default function Flex({
  children,
  direction = "row",
  justify,
  align,
  gap,
}: Props) {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: direction,
        justifyContent: justify,
        alignItems: align,
        gap,
      }}
    >
      {children}
    </div>
  );
}
