/** Faixa de sinalização de segurança (amarelo e preto), usada como divisor entre seções. */
export default function HazardDivider({ className = "" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      className={`h-2 w-full opacity-90 ${className}`}
      style={{ backgroundImage: "repeating-linear-gradient(-45deg, #F5B800 0 12px, #101311 12px 24px)" }}
    />
  );
}