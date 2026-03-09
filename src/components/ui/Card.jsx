const Card = ({ children, className = '' }) => {
  return (
    <div
      className={[
        'rounded-xl border border-neutral-200 bg-white shadow-sm',
        className,
      ].join(' ')}
    >
      {children}
    </div>
  )
}

const CardHeader = ({ title, subtitle }) => {
  return (
    <div className="border-b border-neutral-100 px-5 py-4">
      <h2 className="text-base font-semibold text-neutral-900">{title}</h2>
      {subtitle ? (
        <p className="mt-1 text-xs text-neutral-500">{subtitle}</p>
      ) : null}
    </div>
  )
}

const CardBody = ({ children, className = '' }) => {
  return <div className={['px-5 py-4', className].join(' ')}>{children}</div>
}

export { Card, CardHeader, CardBody }
