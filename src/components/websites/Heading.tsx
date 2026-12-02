/** Reveal delay for a staggered element, as the `--reveal-delay` custom property the global reveal CSS reads. */
export const delay = (ms: number) => ({ style: { "--reveal-delay": `${ms}ms` } as React.CSSProperties });

/** Two-line section headline: each line is masked and rises in, the second a beat later. */
export default function Heading({ lines, className = "text-[clamp(34px,4vw,56px)]" }: { lines: readonly string[]; className?: string }) {
  return (
    <h2 className={`display ${className}`}>
      <span className="line-mask"><span>{lines[0]}</span></span>{" "}
      {lines[1] && (
        <span className="line-mask" {...delay(90)}><span>{lines[1]}</span></span>
      )}
    </h2>
  );
}
