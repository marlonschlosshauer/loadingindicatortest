import { DemoLink } from "./components/demo-link";

const examples = [
  {
    href: "/demo/products/aurora-chair",
    eyebrow: "Product",
    title: "Aurora Chair",
    description: "A two-segment catch-all path.",
  },
  {
    href: "/demo/companies/northstar/about",
    eyebrow: "Company",
    title: "Northstar Studio",
    description: "A three-segment catch-all path.",
  },
  {
    href: "/demo/campaigns/summer/berlin/launch",
    eyebrow: "Campaign",
    title: "Berlin Summer Launch",
    description: "A deeply nested catch-all path.",
  },
] as const;

export default function Home() {
  return (
    <main className="shell">
      <section className="hero">
        <p className="eyebrow">Next.js navigation prototype</p>
        <h1>Keep the page. Show the wait.</h1>
        <p className="lede">
          Each destination takes 2.5 seconds to render on the server. While it
          does, the current page stays visible and the clicked link portals a
          global indicator into the document body.
        </p>
      </section>

      <section className="demo-grid" aria-label="Slow route examples">
        {examples.map((example, index) => (
          <DemoLink className="demo-card" href={example.href} key={example.href}>
            <span className="demo-card__number">0{index + 1}</span>
            <span className="eyebrow">{example.eyebrow}</span>
            <strong>{example.title}</strong>
            <span>{example.description}</span>
            <span className="demo-card__action">Open slow route →</span>
          </DemoLink>
        ))}
      </section>

      <aside className="explanation">
        <span className="status-dot" aria-hidden="true" />
        <p>
          There is intentionally no <code>loading.tsx</code>. The links also
          disable prefetching so the pending state is easy to observe.
        </p>
      </aside>
    </main>
  );
}
