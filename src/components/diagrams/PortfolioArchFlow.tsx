const stages = [
  ['Write', 'Markdown holds each question, source and attribution.'],
  ['Build', 'Astro generates local pages, links and figures.'],
  ['Publish', 'GitHub Pages receives the build after a push to main.'],
];

export default function PortfolioArchFlow() {
  return (
    <ol className="steps" aria-label="Website publishing sequence">
      {stages.map(([stage, detail], index) => (
        <li key={stage}>
          <p className="eyebrow">0{index + 1} / {stage}</p>
          <p>{detail}</p>
        </li>
      ))}
    </ol>
  );
}
