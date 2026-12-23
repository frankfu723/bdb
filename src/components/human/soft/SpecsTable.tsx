import {
  HUMAN_SOFT_SPECS,
} from '@/data/regional/products/human-soft';

export default function SpecsTable() {
  const {
    title,
    headers: HEADERS,
    rows: ROWS,
  } = HUMAN_SOFT_SPECS;

  const modelIndexes = Array.from(
    { length: HEADERS.length - 1 },
    (_, i) => i + 1
  );

  return (
    <>
      <h2 className="mb-6 text-center font-sans text-3xl font-semibold text-green-900 md:mb-8 md:text-4xl">
        {title}
      </h2>

      {/* ==========================================
          手機版
      ========================================== */}

      <div className="space-y-5 md:hidden">

        {modelIndexes.map((colIdx) => (
          <section
            key={colIdx}
            className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm"
          >

            <div className="bg-green-900/90 px-4 py-3 text-center font-sans font-semibold leading-relaxed text-white">
              {HEADERS[colIdx]}
            </div>

            <table className="w-full border-collapse">

              <tbody>

                {ROWS.map((row, rowIdx) => (
                  <tr
                    key={row.label}
                    className={
                      rowIdx % 2
                        ? 'bg-gray-50'
                        : 'bg-white'
                    }
                  >

                    <th
                      scope="row"
                      className="w-32 align-top border-t border-gray-200 px-3 py-2 text-left font-semibold text-green-900"
                    >
                      {row.label}
                    </th>

                    <td className="break-words whitespace-pre-line border-t border-gray-200 px-3 py-2 leading-relaxed text-gray-800">
                      {row.v[colIdx - 1]}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </section>
        ))}

      </div>

      {/* ==========================================
          桌機版
      ========================================== */}

      <div className="hidden overflow-x-auto md:block">

        <table className="w-full min-w-[900px] table-auto border-collapse border border-gray-200 font-sans text-sm text-green-900 md:text-base">

          <thead>

            <tr className="bg-green-900 text-white">

              {HEADERS.map((header) => (
                <th
                  key={header}
                  scope="col"
                  className="whitespace-nowrap border border-gray-200 px-4 py-3 text-center md:px-5 md:py-4"
                >
                  {header}
                </th>
              ))}

            </tr>

          </thead>

          <tbody>

            {ROWS.map(({ label, v }, rowIdx) => (
              <tr
                key={label}
                className={
                  rowIdx % 2 === 0
                    ? 'bg-white'
                    : 'bg-gray-50'
                }
              >

                <th
                  scope="row"
                  className="whitespace-nowrap border border-gray-200 px-4 py-3 text-center font-semibold md:px-5 md:py-4"
                >
                  {label}
                </th>

                {v.map((cell, cellIdx) => (
                  <td
                    key={`${label}-${cellIdx}`}
                    className="whitespace-pre-line border border-gray-200 px-4 py-3 text-center align-middle leading-relaxed md:px-5 md:py-4"
                  >
                    {cell}
                  </td>
                ))}

              </tr>
            ))}

          </tbody>

        </table>

      </div>
    </>
  );
}