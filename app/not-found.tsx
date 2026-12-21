import Link from "next/link";
import { ArrowIcon } from "@/components/ArrowIcon";

export default function NotFound() {
  return (
    <main className="not-found">
      <div aria-hidden="true" className="not-found-mark">404</div>
      <h1>This coordinate is outside the field notes.</h1>
      <p>The page may have moved, but the selected work is still mapped.</p>
      <Link className="button button--primary" href="/">
        Return home <ArrowIcon />
      </Link>
    </main>
  );
}
