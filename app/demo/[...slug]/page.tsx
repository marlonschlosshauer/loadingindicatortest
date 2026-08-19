import { DemoLink } from "../../components/demo-link";

const DELAY_MS = 2_500;

export const instant = false;

async function loadMockPage(slug: string[]) {
  await new Promise((resolve) => setTimeout(resolve, DELAY_MS));

  const title = slug
    .at(-1)!
    .split("-")
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");

  return {
    title,
    path: slug.join(" / "),
    renderedAt: new Intl.DateTimeFormat("en", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    }).format(new Date()),
  };
}

export default async function SlowCatchAllPage({
  params,
}: PageProps<"/demo/[...slug]">) {
  const { slug } = await params;
  const page = await loadMockPage(slug);

  return (
    <main className="shell">
      <DemoLink className="back-link" href="/">
        ← Back to examples
      </DemoLink>

      <article className="result-card">
        <p className="eyebrow">Slow catch-all route resolved</p>
        <h1>{page.title}</h1>
        <p className="lede">
          This entire page was held back until the mock server function
          completed. The previous screen remained visible during that time.
        </p>

        <dl className="result-details">
          <div>
            <dt>Catch-all value</dt>
            <dd>{page.path}</dd>
          </div>
          <div>
            <dt>Artificial delay</dt>
            <dd>{DELAY_MS.toLocaleString()} ms</dd>
          </div>
          <div>
            <dt>Finished rendering</dt>
            <dd>{page.renderedAt}</dd>
          </div>
        </dl>
      </article>

      <nav className="next-links" aria-label="Try another slow route">
        <DemoLink href="/demo/regions/europe/germany/berlin">
          Try another slow route
        </DemoLink>
        <DemoLink href="/demo/articles/caching/instant-navigation">
          Try a different shape
        </DemoLink>
      </nav>
    </main>
  );
}
