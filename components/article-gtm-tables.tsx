function EditorialTable({
  caption,
  columns,
  rows,
}: {
  caption: string;
  columns: string[];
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
              <th scope="row" className="px-4 py-3 align-top font-medium text-zinc-800 dark:text-zinc-200">
                {row[0]}
              </th>
              {row.slice(1).map((cell) => (
                <td key={cell} className="px-4 py-3 align-top text-zinc-600 dark:text-zinc-400">
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function GtmLaunchTable() {
  return (
    <EditorialTable
      caption="A launch plan and a go-to-market system answer different questions. A business can have several launches inside one system."
      columns={["Launch plan", "GTM operating system"]}
      rows={[
        ["Organised around a specific event", "Maintained throughout the commercial life of a product"],
        ["Communicates activities and dates", "Connects decisions, initiatives and evidence"],
        ["Focuses on initial market introduction", "Includes acquisition, adoption, conversion and retention"],
        ["Often completed once the launch occurs", "Continues as the market and product change"],
        ["Evaluated against launch objectives", "Evaluated against evolving business objectives"],
        ["Primarily answers what happens at launch", "Answers how the business operates in its market"],
      ]}
    />
  );
}

export function GtmPageTable() {
  return (
    <EditorialTable
      caption="A proposed execution page. The groups do not require a particular software platform."
      columns={["Information group", "Purpose"]}
      rows={[
        ["Strategic context", "Explain why the initiative exists and which business objective it supports"],
        ["Customer segment", "Identify the audience, intended customer behaviour and relevant market assumptions"],
        ["Hypothesis", "Establish what the initiative is expected to demonstrate"],
        ["Readiness and dependencies", "Identify the product, technical and commercial conditions required"],
        ["Ownership", "Establish the person responsible for coordinating the initiative"],
        ["Execution plan", "Define the workstreams, activities and relevant milestones"],
        ["Resources", "Establish the available budget, people and capabilities"],
        ["Success and decision criteria", "Define how evidence will be evaluated and subsequent decisions made"],
        ["Status and decision history", "Maintain current information, important changes and unresolved questions"],
      ]}
    />
  );
}

export function GtmSaasTable() {
  return (
    <EditorialTable
      caption="Illustrative execution page for a fictional B2B product. Not a reproduction of a client strategy, and not a target to copy."
      columns={["Field", "Illustrative example"]}
      rows={[
        ["Business objective", "Establish initial commercial demand from a defined B2B segment"],
        ["Target audience", "HR decision-makers at selected small and medium-sized businesses"],
        ["Hypothesis", "A clear anonymous feedback proposition will generate relevant product evaluations"],
        ["Distribution", "Targeted founder-led outreach and relevant educational content"],
        ["Product readiness", "Working onboarding, appropriate anonymity safeguards and a demonstrable product experience"],
        ["Owner", "Growth lead coordinating product and commercial contributors"],
        ["Measurement", "Qualified responses, product evaluations, activated accounts and customer objections"],
        ["Decision criteria", "Continue, revise or discontinue the approach based on agreed evidence"],
        ["Dependencies", "Product readiness, accurate positioning, tracking and appropriate data protection requirements"],
      ]}
    />
  );
}

export function GtmModelsTable() {
  return (
    <EditorialTable
      caption="Illustrative indicators. The measure of progress depends on the business model."
      columns={["Business model", "Principal GTM relationship", "Meaningful evidence"]}
      rows={[
        ["B2B SaaS", "Buyer needs, product value and commercial conversion", "Qualified pipeline, activated accounts, retention and revenue"],
        ["Consumer technology", "Acquisition, engagement and continued utility", "Activation, repeat usage, retention and monetisation"],
        ["Marketplace", "Participation across multiple sides of the market", "Successful matches, completed interactions and repeat participation"],
        ["Developer infrastructure", "Technical accessibility and ecosystem adoption", "Successful integrations, deployed applications and sustained usage"],
        ["Enterprise e-commerce", "Digital adoption within existing commercial processes", "Customer adoption, online transactions and channel contribution"],
        ["Independent software", "Efficient distribution relative to product economics", "Paying customers, retention, acquisition efficiency and revenue"],
      ]}
    />
  );
}

export function GtmChangeTable() {
  return (
    <EditorialTable
      caption="Not every new observation justifies rewriting the strategy. The response should match the kind of change."
      columns={["Type of change", "Example", "System response"]}
      rows={[
        ["Execution change", "A content format generates insufficient qualified engagement", "Revise the initiative while preserving the strategic objective"],
        ["Assumption change", "Customer interviews challenge the selected buyer profile", "Review the customer profile, positioning and dependent initiatives"],
        ["Market or business change", "A product capability creates a materially different commercial opportunity", "Reassess the relevant sections of the wider GTM strategy"],
      ]}
    />
  );
}
