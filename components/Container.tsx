export default function Container({
  children,
  maxWidth = 1200,
}: {
  children: React.ReactNode;
  maxWidth?: number;
}) {
  return (
    <div
      style={{
        width: "100%",
        maxWidth,
        margin: "0 auto",
        padding: "0 30px",
      }}
    >
      {children}
    </div>
  );
}
