
export default function VisualizerCanvas({ step }) {
  if (!step || !Array.isArray(step.array)) {
    return (
      <div className="h-80 mt-md flex items-center justify-center border border-border rounded">
        <p className="font-mono text-code-md text-text-secondary">
          Visualizer step data is unavailable.
        </p>
      </div>
    )
  }

  const maxValue = Math.max(...step.array)

  const comparingIndexes = Array.isArray(step.comparing)
    ? step.comparing
    : []

  const swappingIndexes = Array.isArray(step.swapping)
    ? step.swapping
    : []

  const sortedIndexes = Array.isArray(step.sorted)
    ? step.sorted
    : []

  function getBarColor(index) {
    if (sortedIndexes.includes(index)) {
      return 'bg-success'
    }

    if (swappingIndexes.includes(index)) {
      return 'bg-error'
    }

    if (comparingIndexes.includes(index)) {
      return 'bg-tertiary'
    }

    return 'bg-secondary'
  }

  return (
    <div className="h-80 mt-md flex items-end gap-sm border border-border rounded px-md pt-lg">
      {step.array.map((value, index) => {
        const barHeight = Math.max(
          (value / maxValue) * 220,
          24,
        )

        return (
          <div
            key={`${value}-${index}`}
            className="flex-1 min-w-0 flex flex-col items-center justify-end gap-xs"
          >
            <span className="font-mono text-code-md text-text-body">
              {value}
            </span>

            <div
              className={[
                'w-full max-w-20 rounded-t',
                'transition-all duration-300',
                getBarColor(index),
              ].join(' ')}
              style={{
                height: `${barHeight}px`,
              }}
            />
          </div>
        )
      })}
    </div>
  )
}
