import { notFound } from "next/navigation";
import { dict, isLang, type Lang } from "@/lib/i18n";

export default async function CompanyPage({
  params,
}: {
  params: Promise<{ lang: string }>;
}) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang as Lang];
  const c = t.company;

  return (
    <>
      <section className="page-head">
        <div className="container">
          <p className="section-label">{c.label}</p>
          <h1 className="page-title">{c.title}</h1>
          <p className="page-lead">{c.lead}</p>
        </div>
      </section>

      <section className="section">
        <div className="container page-content">
          <table className="company-table">
            <tbody>
              {c.table.map((row) => (
                <tr key={row.label}>
                  <th scope="row">{row.label}</th>
                  <td>
                    {row.value.includes("@") ? (
                      <a href={`mailto:${row.value}`}>{row.value}</a>
                    ) : (
                      row.value
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="purpose">
            <h2>{c.purposeTitle}</h2>
            <ol>
              {c.purpose.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ol>
            <p className="note">{c.note}</p>
          </div>
        </div>
      </section>
    </>
  );
}
