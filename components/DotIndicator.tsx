// 4-dot step progress indicator.
// The active dot is full-opacity green; the others show their own color at 50%.

const DOT_COLORS = ["#22c55e", "#a16207", "#c2410c", "#b91c1c"] as const;

type DotIndicatorProps = {
  activeStep: number; // 0-indexed
  className?: string;
};

export default function DotIndicator({
  activeStep,
  className = "",
}: DotIndicatorProps) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      {DOT_COLORS.map((color, i) => {
        const isActive = i === activeStep;
        return (
          <span
            key={i}
            className="h-2 w-2 rounded-full"
            style={{
              backgroundColor: isActive ? "#22c55e" : color,
              opacity: isActive ? 1 : 0.5,
            }}
          />
        );
      })}
    </div>
  );
}
