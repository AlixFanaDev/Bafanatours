import Link from "next/link";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="page-container flex min-h-[70vh] flex-col items-center justify-center py-24 text-center">
      <p className="text-xs font-semibold tracking-[0.2em] text-accent-ink uppercase">
        404
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold sm:text-5xl">
        This track ends here
      </h1>
      <p className="mt-4 max-w-md text-muted">
        The page you are looking for was moved, renamed or never existed. The dunes shift
        — so do URLs.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" withArrow>
          Back home
        </Button>
        <Button href="/trips" variant="outline">
          Browse trips
        </Button>
      </div>
      <p className="mt-10 text-sm text-subtle">
        Or{" "}
        <Link href="/contact" className="text-accent-ink underline underline-offset-4">
          tell us what you were looking for
        </Link>
        .
      </p>
    </div>
  );
}
