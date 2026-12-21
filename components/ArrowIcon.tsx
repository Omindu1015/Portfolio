type ArrowIconProps = {
  direction?: "right" | "down" | "up-right";
};

export function ArrowIcon({ direction = "right" }: ArrowIconProps) {
  const transform =
    direction === "down"
      ? "rotate(90 12 12)"
      : direction === "up-right"
        ? "rotate(-45 12 12)"
        : undefined;

  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <g transform={transform}>
        <path d="M4 12H20" />
        <path d="M14 6L20 12L14 18" />
      </g>
    </svg>
  );
}
