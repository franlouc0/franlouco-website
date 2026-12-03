import { ThemeCoverImage } from "@/components/theme-header-image";

const NODES = [
  { id: "01", name: "Understand the Business" },
  { id: "02", name: "Determine the Opportunity" },
  { id: "03", name: "Evaluate the Commitment" },
  { id: "04", name: "Develop Operating Capability" },
  { id: "05", name: "Establish Execution and Accountability" },
];

export function OperatingModelFigure() {
  return (
    <figure className="my-8">
      <div className="relative aspect-[16/9] overflow-hidden rounded-lg">
        <ThemeCoverImage
          light="/methodology/operating-model-light.jpg"
          dark="/methodology/operating-model-dark.jpg"
          alt="Five connected operating domains surrounding a central executive decision system. The centre is labelled Executive decision-making, Evidence plus judgement."
          className="object-contain"
          sizes="(max-width: 1024px) 100vw, calc(100vw - 20rem)"
        />
      </div>
      <ol className="sr-only">
        {NODES.map((node) => (
          <li key={node.id}>{node.id}. {node.name}</li>
        ))}
      </ol>
      <figcaption className="mt-3 space-y-1 text-sm text-zinc-600 dark:text-zinc-400">
        <p>Five connected operating responsibilities. One continuing decision process.</p>
        <p>Conceptual illustration of the proposed methodology. Connections indicate relationships, not measured effects or compulsory progression.</p>
      </figcaption>
    </figure>
  );
}
