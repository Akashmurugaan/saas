import { User } from 'lucide-react'
import { forwardRef } from 'react'

const ProfileChip = forwardRef(({ name, ...props }, ref) => {
  return (
    <button
      type="button"
      ref={ref}
      className="flex items-center gap-2 rounded-lg border border-neutral-200 bg-white px-3 py-2 text-sm text-neutral-700 shadow-sm transition hover:bg-neutral-50 focus:outline-none focus:ring-2 focus:ring-neutral-300"
      aria-label="Profile"
      {...props}
    >
      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-neutral-900 text-white">
        <User className="h-4 w-4" />
      </span>
      <span className="hidden sm:block">{name}</span>
    </button>
  )
})

ProfileChip.displayName = 'ProfileChip'

export default ProfileChip
