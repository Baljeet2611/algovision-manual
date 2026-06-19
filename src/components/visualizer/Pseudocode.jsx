
const PSEUDOCODE_LINES = [
  'Start Bubble Sort',
  'Repeat passes through the array',
  'Compare adjacent values',
  'Check whether left value is greater',
  'Swap the two values',
  'Mark the final position as sorted',
  'Sorting complete',
]

export default function PseudocodePanel({ activeLine = 0 }) {
  return (
    <div className="mt-lg rounded border border-border bg-elevated p-md">
      <p className="text-label-caps text-secondary uppercase tracking-widest">
        Pseudocode
      </p>

      <div className="mt-sm flex flex-col gap-xs">
        {PSEUDOCODE_LINES.map((line, index) => {
          const isActive = index === activeLine

          return (
            <div
              key={line}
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

