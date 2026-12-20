import Link from "next/link";

export default function Byline() {
  return (
    <p className="byline">
      By <Link href="/about">Justin McGrane</Link>
    </p>
  );
}
