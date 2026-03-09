const SidebarItem = ({ label, icon: Icon, active, onClick, collapsed }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      title={collapsed ? label : undefined}
      className={[
        'flex w-full items-center rounded-lg py-2.5 text-sm transition',
        collapsed ? 'justify-center px-2' : 'gap-3 px-3 text-left',
        active
          ? 'bg-neutral-900 text-white shadow-sm'
          : 'text-neutral-700 hover:bg-neutral-100',
      ].join(' ')}
    >
      {Icon ? (
        <span
          className={[
            'flex h-8 w-8 items-center justify-center rounded-md',
            active ? 'bg-white/10' : 'bg-neutral-100 text-neutral-600',
          ].join(' ')}
        >
          <Icon className="h-4 w-4" />
        </span>
      ) : null}
      {!collapsed ? <span className="truncate">{label}</span> : null}
    </button>
  )
}

export default SidebarItem
