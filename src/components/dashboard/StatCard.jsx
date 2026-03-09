import { Card, CardBody } from '../ui/Card'

const tones = {
  indigo: 'bg-gradient-to-br from-indigo-600 to-sky-500',
  purple: 'bg-gradient-to-br from-purple-600 to-fuchsia-500',
  amber: 'bg-gradient-to-br from-amber-500 to-rose-500',
  neutral: 'bg-neutral-900',
}

const StatCard = ({ label, value, icon: Icon, tone = 'neutral' }) => {
  const hasIcon = !!Icon
  const toneClass = tones[tone] ?? tones.neutral

  return (
    <Card className="overflow-hidden">
      <CardBody className="flex items-center gap-4">
        <div
          className={[
            'flex h-10 w-10 items-center justify-center rounded-xl text-white shadow-sm',
            toneClass,
          ].join(' ')}
        >
          {hasIcon ? <Icon className="h-5 w-5" /> : null}
        </div>
        <div className="min-w-0">
          <p className="text-sm text-neutral-500">{label}</p>
          <p className="mt-1 truncate text-2xl font-semibold">{value}</p>
        </div>
      </CardBody>
    </Card>
  )
}

export default StatCard
