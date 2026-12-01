const progress = [
  ["Activity", "Publish an acquisition campaign", "Work was performed"],
  ["Output", "Generate qualified website visits", "The work produced an observable result"],
  ["Customer behaviour", "Increase product activation", "Customers responded in a relevant way"],
  ["Commercial outcome", "Generate retained paying customers", "The activity contributed to business value"],
  ["Strategic learning", "Establish that a channel is unsuitable", "The business reduced uncertainty"],
];

const reviews = [
  ["Quarterly", "Establish business direction", "Strategic priorities and resource allocation"],
  ["Monthly", "Review performance and assumptions", "Updated objectives and investment decisions"],
  ["Weekly", "Coordinate execution", "Owners, dependencies and next actions"],
  ["As required", "Resolve critical issues", "Decisions, escalations and changes"],
];

function EditorialTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: [string, string, string];
  rows: string[][];
}) {
  return (
    <div className="my-8 overflow-x-auto rounded-lg border border-zinc-200 dark:border-zinc-800">
      <table className="w-full min-w-[640px] border-collapse text-left text-sm">
        <caption className="border-b border-zinc-200 px-4 py-3 text-left text-sm text-zinc-600 dark:border-zinc-800 dark:text-zinc-400">
          {caption}
        </caption>
        <thead className="bg-zinc-50 dark:bg-zinc-900/60">
          <tr>
            {columns.map((column) => (
              <th key={column} scope="col" className="px-4 py-3 font-semibold text-zinc-900 dark:text-zinc-50">
                {column}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]} className="border-t border-zinc-200 dark:border-zinc-800">
              <th scope="row" className="px-4 py-3 font-medium text-zinc-800 dark:text-zinc-200">
                {row[0]}
              </th>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{row[1]}</td>
              <td className="px-4 py-3 text-zinc-600 dark:text-zinc-400">{row[2]}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function ExecutionProgressTable() {
  return (
    <EditorialTable
      caption="Activity, output and outcome are related. They are not the same result, and the sequence is not universal."
      columns={["Measurement level", "Example", "What it establishes"]}
      rows={progress}
    />
  );
}

export function OperatingRhythmTable() {
  return (
    <EditorialTable
      caption="A review is useful when it produces a decision. The cadence should fit the business."
      columns={["Operating review", "Primary purpose", "Typical outputs"]}
      rows={reviews}
    />
  );
}
