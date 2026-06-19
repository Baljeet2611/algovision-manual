
const LEGEND_ITEMS = [
  {
    label: 'Default',
    colorClass: 'bg-secondary',
  },
  {
    label: 'Comparing',
    colorClass: 'bg-tertiary',
  },
  {
    label: 'Swapping',
    colorClass: 'bg-error',
  },
  {
    label: 'Sorted',
    colorClass: 'bg-success',
  },
]

export default function VisualizerLegend() {
  return (
    <div className="flex flex-wrap gap-md">
      {LEGEND_ITEMS.map((item) => (
        <div
          key={item.label}
          className="flex items-center gap-xs"
        >
          <span
            className={[
              'h-3 w-3 rounded-full',
              item.colorClass,
            ].join(' ')}
          />

          <span className="text-body-md text-text-secondary">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  )
}
