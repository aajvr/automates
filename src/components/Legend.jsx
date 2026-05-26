export default function Legend({ showDead, dark }) {
  const items = [
    { label: 'Active', color: '#4f6ef7', ring: 'rgba(79,110,247,0.6)' },
    { label: 'Accept', color: dark ? 'rgba(4,55,35,0.85)' : '#ffffff', ring: '#10b981' },
    { label: 'Start q0', color: dark ? 'rgba(38,8,95,0.85)' : '#ffffff', ring: '#8b5cf6' },
    ...(showDead ? [{ label: 'Dead q8', color: dark ? 'rgba(55,4,4,0.85)' : '#ffffff', ring: '#ef4444' }] : []),
  ]

  return (
    <div
      className="flex flex-col gap-2 p-3 flex-shrink-0 w-[145px]"
      style={{ borderRight: dark ? '1px solid rgba(79,110,247,0.1)' : '1px solid rgba(79,110,247,0.1)' }}
    >
      <span
        className="text-[0.65rem] uppercase tracking-[.14em] font-bold"
        style={{ color: dark ? 'rgba(100,145,255,0.6)' : 'rgba(79,110,247,0.6)' }}
      >
        Legend
      </span>
      <div className="flex flex-col gap-1.5">
        {items.map(({ label, color, ring }) => (
          <div key={label} className="flex items-center gap-2">
            <div
              className="w-3 h-3 rounded-full flex-shrink-0"
              style={{
                background: color,
                boxShadow: `0 0 0 1.5px ${ring}`,
              }}
            />
            <span
              className="text-[0.72rem]"
              style={{ color: dark ? 'rgba(160,190,255,0.65)' : 'rgba(30,58,138,0.7)' }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
