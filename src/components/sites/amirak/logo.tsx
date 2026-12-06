/* eslint-disable @next/next/no-img-element */
type Tone = "navy" | "deep" | "light";

const MARK: Record<Tone, string> = {
  navy: "/brand/amirak-mark-on-navy.svg",
  deep: "/brand/amirak-mark-on-deep.svg",
  light: "/brand/amirak-mark.svg",
};
const WORD: Record<Tone, string> = {
  navy: "/brand/amirak-wordmark-on-navy.svg",
  deep: "/brand/amirak-wordmark-on-deep.svg",
  light: "/brand/amirak-wordmark.svg",
};

export function Logo({ tone = "navy", className = "" }: { tone?: Tone; className?: string }) {
  return (
    <span className={`flex items-center gap-3 ${className}`}>
      <img src={MARK[tone]} alt="" className="h-11 w-11" />
      <img src={WORD[tone]} alt="Amirak Trading" className="h-[30px] w-auto" />
    </span>
  );
}
