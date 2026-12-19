import { notFound } from "next/navigation";

// Affiliate products page is commented out.
export default function AffiliateProductsPage() {
  notFound();
}

/*
import type { ReactNode } from "react";
import type { Metadata } from "next";
import {
  AFFILIATE_SECTIONS,
  countAffiliateProducts,
  countDocUrls,
  sectionProducts,
  type AffiliateSection,
  type Block,
  type DocProductLink,
  type ListItem,
  type ProductLink,
  type TableCell,
} from "@/lib/affiliate-products";

export const metadata: Metadata = {
  title: "Affiliate Products · T Mitch Machine",
  description: "Private shopping and affiliate product reference list.",
  robots: {
    index: false,
    follow: false,
    nocache: true,
    googleBot: {
      index: false,
      follow: false,
      noimageindex: true,
    },
  },
};

const totalProducts = countAffiliateProducts();
const docUrls = countDocUrls();

function ExternalLink({ href, children }: { href: string; children: ReactNode }) {
  const external = href.startsWith("http");
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {children}
    </a>
  );
}

function MoreLinks({ links }: { links?: ProductLink[] }) {
  if (!links?.length) return null;
  return (
    <>
      {links.map((link) => (
        <ExternalLink key={`${link.label}-${link.url}`} href={link.url}>
          {link.label}
        </ExternalLink>
      ))}
    </>
  );
}

function norm(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "");
}

function claimLink(text: string, pool: DocProductLink[]) {
  const normalized = norm(text);
  let best = -1;
  let bestScore = -1;
  pool.forEach((item, index) => {
    const name = norm(item.name);
    // Exact names win. A longer name may only match when this text actually contains it,
    // so "Lower waist pillow" does not take the "Lower Waist Pillow 2" URL.
    const score =
      normalized === name ? 1_000_000 + name.length : name.length >= 8 && normalized.includes(name) ? name.length : -1;
    if (score > bestScore) {
      best = index;
      bestScore = score;
    }
  });
  if (best < 0) return undefined;
  const [item] = pool.splice(best, 1);
  return item;
}

function ItemText({ item, pool }: { item: ListItem; pool: DocProductLink[] }) {
  if (typeof item === "string") {
    const claimed = claimLink(item, pool);
    if (!claimed) return item;
    return (
      <>
        <ExternalLink href={claimed.links[0].url}>{item}</ExternalLink>{" "}
        <span className="aff-more">
          <MoreLinks links={claimed.links.slice(1)} />
        </span>
      </>
    );
  }
  const claimed = claimLink(item.text, pool);
  const href = claimed?.links[0].url ?? item.href;
  return (
    <>
      <ExternalLink href={href}>{item.text}</ExternalLink>
      {item.more?.length || (claimed && claimed.links.length > 1) ? (
        <span className="aff-more">
          {" "}
          <MoreLinks links={claimed ? claimed.links.slice(1) : item.more} />
        </span>
      ) : null}
    </>
  );
}

function CellText({ cell }: { cell: TableCell }) {
  if (typeof cell === "string") return cell;
  return (
    <>
      <ExternalLink href={cell.href}>{cell.text}</ExternalLink>
      {cell.more?.length ? (
        <span className="aff-more">
          {" "}
          <MoreLinks links={cell.more} />
        </span>
      ) : null}
    </>
  );
}

function ProductTable({ section }: { section: AffiliateSection }) {
  const products = sectionProducts(section);
  if (products.length === 0) return null;
  const linked = products.some((product) => product.links?.length);
  return (
    <table className="aff-table">
      <thead>
        <tr>
          <th scope="col">Product</th>
          <th scope="col">{linked ? "More" : "Amount"}</th>
        </tr>
      </thead>
      <tbody>
        {products.map((product, index) => (
          <tr key={`${section.id}-${index}`}>
            <td>
              {product.links?.[0] ? (
                <ExternalLink href={product.links[0].url}>{product.name}</ExternalLink>
              ) : (
                product.name
              )}
            </td>
            <td className={product.links && product.links.length > 1 ? "aff-more" : product.amount ? "aff-amount" : "aff-amount muted"}>
              {product.links?.length ? (
                product.links.length > 1 ? <MoreLinks links={product.links.slice(1)} /> : "—"
              ) : (
                (product.amount ?? "—")
              )}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

function SectionBlock({
  block,
  sectionId,
  pool,
}: {
  block: Block;
  sectionId: string;
  pool: DocProductLink[];
}) {
  if (block.type === "paragraphs") {
    return (
      <div className="aff-copy">
        {block.text.map((paragraph) => {
          const claimed = claimLink(paragraph, pool);
          return (
            <p key={paragraph}>
              {claimed ? (
                <>
                  <ExternalLink href={claimed.links[0].url}>{paragraph}</ExternalLink>{" "}
                  <span className="aff-more">
                    <MoreLinks links={claimed.links.slice(1)} />
                  </span>
                </>
              ) : (
                paragraph
              )}
            </p>
          );
        })}
      </div>
    );
  }

  if (block.type === "subhead") {
    return <h3>{block.text}</h3>;
  }

  if (block.type === "list") {
    return (
      <ul>
        {block.items.map((item, index) => (
          <li key={`${sectionId}-item-${index}`}>
            <ItemText item={item} pool={pool} />
          </li>
        ))}
      </ul>
    );
  }

  if (block.type === "table") {
    return (
      <div className="aff-scroll">
        <table className="aff-table">
          <thead>
            <tr>
              {block.headers.map((header) => (
                <th key={header} scope="col">
                  {header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIndex) => (
              <tr key={`${sectionId}-row-${rowIndex}`}>
                {row.map((cell, cellIndex) => (
                  <td key={`${sectionId}-${rowIndex}-${cellIndex}`}>
                    <CellText cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }

  const entry = block.recipe;
  return (
    <article className="aff-recipe">
      <h3>{entry.title}</h3>
      {entry.intro ? <p>{entry.intro}</p> : null}
      {entry.ingredients?.length ? (
        <>
          <h4>Ingredients</h4>
          <ul>
            {entry.ingredients.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </>
      ) : null}
      {entry.steps?.length ? (
        <>
          <h4>Instructions</h4>
          <ol>
            {entry.steps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ol>
        </>
      ) : null}
      {entry.note ? <p className="aff-recipe-note">{entry.note}</p> : null}
    </article>
  );
}

const styles = `
  .aff { font-size: 15px; line-height: 1.55; }
  .aff .aff-lede { max-width: 36rem; margin: 0 auto 8px; color: #444; }
  .aff .aff-summary {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
    justify-content: center;
    margin: 18px 0 8px;
  }
  .aff .aff-stat {
    border: 1px solid #000;
    padding: 12px 18px;
    min-width: 140px;
    text-align: center;
  }
  .aff .aff-stat strong {
    display: block;
    font-size: 28px;
    line-height: 1.1;
    color: #001aff;
  }
  .aff .aff-stat span {
    font-size: 12px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #555;
  }
  .aff h2 {
    font-size: 18px;
    margin: 40px 0 14px;
    padding-bottom: 8px;
    border-bottom: 1px solid #ddd;
  }
  .aff .aff-count {
    font-weight: 400;
    color: #777;
    font-size: 14px;
  }
  .aff .aff-table {
    width: 100%;
    border-collapse: collapse;
  }
  .aff .aff-table th,
  .aff .aff-table td {
    padding: 10px 8px;
    border-bottom: 1px solid #eee;
    text-align: left;
    vertical-align: top;
  }
  .aff .aff-table th {
    font-size: 12px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #666;
    border-bottom-color: #ccc;
  }
  .aff .aff-amount {
    white-space: nowrap;
    font-weight: 700;
    color: #001aff;
    width: 5.5rem;
  }
  .aff .aff-amount.muted {
    font-weight: 400;
    color: #aaa;
  }
  .aff .aff-note {
    margin-top: 36px;
    font-size: 13px;
    color: #666;
    text-align: center;
  }
  .aff .aff-intro {
    margin: -6px 0 16px;
    color: #444;
  }
  .aff .aff-toc {
    display: flex;
    flex-wrap: wrap;
    gap: 8px 14px;
    margin: 28px 0 8px;
    padding: 0;
    list-style: none;
  }
  .aff .aff-toc a {
    color: #001aff;
  }
  .aff h3 {
    font-size: 16px;
    margin: 22px 0 8px;
  }
  .aff h4 {
    font-size: 13px;
    margin: 16px 0 6px;
    letter-spacing: 0.04em;
    text-transform: uppercase;
    color: #555;
  }
  .aff .aff-copy p {
    margin: 0 0 10px;
  }
  .aff ul,
  .aff ol {
    margin: 0 0 12px;
    padding-left: 1.25em;
  }
  .aff li {
    margin-bottom: 4px;
  }
  .aff a {
    color: #001aff;
  }
  .aff .aff-more a {
    margin-right: 8px;
    font-weight: 700;
  }
  .aff .aff-scroll {
    overflow-x: auto;
    margin-bottom: 8px;
  }
  .aff .aff-recipe {
    margin: 0 0 22px;
    padding-bottom: 8px;
    border-bottom: 1px solid #f0f0f0;
  }
  .aff .aff-recipe-note {
    color: #555;
    font-size: 14px;
  }
`;

export default function AffiliateProductsPage() {
  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: styles }} />
      <div className="section-container aff">
        <div className="container">
          <div className="row">
            <div className="col-sm-10 col-sm-offset-1">
              <div className="section-container-spacer text-center">
                <h1 className="h2">Affiliate Products</h1>
                <p className="aff-lede">
                  Private reference from the shopping and health notes. Linked names open the product URL from the doc.
                  Numbers in the More column are the extra options for that item.
                </p>
                <ul className="aff-toc">
                  {AFFILIATE_SECTIONS.map((section) => (
                    <li key={section.id}>
                      <a href={`#${section.id}`}>{section.title}</a>
                    </li>
                  ))}
                </ul>
                <div className="aff-summary" aria-label="Product totals">
                  <div className="aff-stat">
                    <strong>{totalProducts}</strong>
                    <span>Total products</span>
                  </div>
                  <div className="aff-stat">
                    <strong>{docUrls}</strong>
                    <span>Product URLs</span>
                  </div>
                  <div className="aff-stat">
                    <strong>{AFFILIATE_SECTIONS.length}</strong>
                    <span>Sections</span>
                  </div>
                </div>
              </div>

              {AFFILIATE_SECTIONS.map((section) => {
                const count = sectionProducts(section).length;
                const pool = [...(section.textLinks ?? [])];
                return (
                  <section key={section.id} id={section.id}>
                    <h2>
                      {section.title}{" "}
                      {count > 0 ? <span className="aff-count">({count})</span> : null}
                    </h2>
                    {section.intro ? <p className="aff-intro">{section.intro}</p> : null}
                    <ProductTable section={section} />
                    {section.blocks?.map((block, index) => (
                      <SectionBlock
                        key={`${section.id}-block-${index}`}
                        block={block}
                        sectionId={section.id}
                        pool={pool}
                      />
                    ))}
                  </section>
                );
              })}

              <p className="aff-note">This page is not indexed and is not linked from the main nav.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

*/
