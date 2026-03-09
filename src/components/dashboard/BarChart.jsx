const BarChart = ({ title, subtitle, data }) => {
  const safeData = Array.isArray(data) ? data : []
  const maxValue = Math.max(1, ...safeData.map((d) => Number(d.value) || 0))

  return (
    <div>
      <div className="mb-4">
        {title ? <p className="text-sm font-semibold text-neutral-900">{title}</p> : null}
        {subtitle ? (
          <p className="mt-1 text-sm text-neutral-500">{subtitle}</p>
        ) : null}
      </div>

      <div className="flex h-44 items-end gap-3 rounded-xl border border-neutral-200 bg-white px-4 py-4">
        {safeData.map((item) => {
          const value = Number(item.value) || 0
          const heightPercent = Math.round((value / maxValue) * 100)

          return (
            <div key={item.label} className="flex min-w-0 flex-1 flex-col items-center gap-2">
              <div className="w-full">
                <div className="h-32 w-full rounded-lg bg-neutral-100 p-1">
                  <div
                    className="flex h-full w-full items-end"
                    aria-label={`${item.label}: ${value}`}
                  >
                    <div
                      className="w-full rounded-md bg-gradient-to-t from-black via-gray-600 to-gray-400"
                      style={{ height: `${heightPercent}%` }}
                      title={`${item.label}: ${value}`}
                    />
                  </div>
                </div>
              </div>

              <p className="w-full truncate text-center text-xs text-neutral-500">
                {item.label}
              </p>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default BarChart
