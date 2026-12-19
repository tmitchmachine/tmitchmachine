import type { Metadata } from "next";
import {
  AFFILIATE_SECTIONS,
  countAffiliateProducts,
  countProductsWithAmount,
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
const withAmount = countProductsWithAmount();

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
                  Private shopping reference. Product amounts from the list are shown next to each item.
                </p>
                <div className="aff-summary" aria-label="Product totals">
                  <div className="aff-stat">
                    <strong>{totalProducts}</strong>
                    <span>Total products</span>
                  </div>
                  <div className="aff-stat">
                    <strong>{withAmount}</strong>
                    <span>With amount listed</span>
                  </div>
                  <div className="aff-stat">
                    <strong>{AFFILIATE_SECTIONS.length}</strong>
                    <span>Sections</span>
                  </div>
                </div>
              </div>

              {AFFILIATE_SECTIONS.map((section) => (
                <section key={section.id} id={section.id}>
                  <h2>
                    {section.title}{" "}
                    <span className="aff-count">({section.products.length})</span>
                  </h2>
                  <table className="aff-table">
                    <thead>
                      <tr>
                        <th scope="col">Product</th>
                        <th scope="col">Amount</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.products.map((product) => (
                        <tr key={`${section.id}-${product.name}`}>
                          <td>{product.name}</td>
                          <td className={product.amount ? "aff-amount" : "aff-amount muted"}>
                            {product.amount ?? "—"}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </section>
              ))}

              <p className="aff-note">This page is not indexed and is not linked from the main nav.</p>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
