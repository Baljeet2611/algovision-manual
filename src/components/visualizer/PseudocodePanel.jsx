
export default function PseudocodePanel({
  lines = [],
  activeLine = 0,
}) {
  return (
    <div className="mt-lg rounded border border-border bg-elevated p-md">
      <p className="text-label-caps text-secondary uppercase tracking-widest">
        Pseudocode
      </p>

      <div className="mt-sm flex flex-col gap-xs">
        {lines.map((line, index) => {
          const isActive = index === activeLine

          return (
            <div
              key={`${index}-${line}`}
              className={[
                'rounded px-sm py-xs',
                'font-mono text-code-md',
                'transition-colors duration-200',
                isActive
                  ? 'bg-primary/10 text-primary'
                  : 'text-text-secondary',
              ].join(' ')}
            >
              <span className="mr-sm text-text-secondary">
                {index + 1}
              </span>

              {line}
            </div>
          )
        })}
      </div>
    </div>
  )
}
