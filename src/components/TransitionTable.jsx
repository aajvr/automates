export default function TransitionTable({ dfa, dfaIndex, trace, dark }) {
  const activePath = trace.done ? new Set(trace.path) : new Set()

  return (
    <div className="flex-1 overflow-auto">
      <table className="w-full border-collapse text-[0.72rem]">
        <thead>
          <tr
            className="sticky top-0 z-10"
            style={{ background: dark ? 'rgba(6,11,38,0.95)' : 'rgba(255,255,255,0.98)' }}
          >
            {['q', 'Meaning', `δ(${dfa.alpha[0]})`, `δ(${dfa.alpha[1]})`, 'F'].map((h, i) => (
              <th
                key={h}
                className="px-3 py-2 font-bold"
                style={{
                  textAlign: i === 1 ? 'left' : 'center',
                  color: dark ? 'rgba(100,145,255,0.7)' : 'rgba(79,110,247,0.7)',
                  borderBottom: dark ? '1px solid rgba(79,110,247,0.12)' : '1px solid rgba(79,110,247,0.12)',
                  width: i === 1 ? '200px' : undefined,
                }}
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: dfa.n }, (_, i) => {
            const isActive = activePath.has(i)
            const isFinal = dfa.ACC.has(i)
            const isDead = dfa.dead.has(i)
            const isStart = i === dfa.START

            const [ta, tb] = dfaIndex === 0
              ? [`q${dfa.T[i]['a']}`, `q${dfa.T[i]['b']}`]
              : [`q${dfa.T[i][0]}`, `q${dfa.T[i][1]}`]

            const rowBg = isActive
              ? dark ? 'rgba(79,110,247,0.1)' : 'rgba(79,110,247,0.06)'
              : 'transparent'

            return (
              <tr
                key={i}
                style={{
                  background: rowBg,
                  borderBottom: dark ? '1px solid rgba(79,110,247,0.06)' : '1px solid rgba(79,110,247,0.07)',
                }}
              >
                <td
                  className="px-3 py-1.5 text-center font-bold"
                  style={{
                    color: isActive ? '#7fa0ff'
                      : isFinal ? '#10b981'
                      : isDead ? '#ef4444'
                      : dark ? 'rgba(160,195,255,0.8)' : '#1e3a8a',
                  }}
                >
                  q{i}
                  {isStart && (
                    <span className="ml-1 text-[0.65rem]" style={{ color: '#8b5cf6' }}>▶</span>
                  )}
                </td>
                <td
                  className="px-3 py-1.5 text-left max-w-[200px] truncate"
                  style={{ color: dark ? 'rgba(100,140,255,0.45)' : 'rgba(79,110,247,0.5)' }}
                >
                  {dfa.DESC[i]}
                </td>
                <td className="px-3 py-1.5 text-center" style={{ color: dark ? 'rgba(160,195,255,0.65)' : '#1e3a8a' }}>
                  {ta}
                </td>
                <td className="px-3 py-1.5 text-center" style={{ color: dark ? 'rgba(160,195,255,0.65)' : '#1e3a8a' }}>
                  {tb}
                </td>
                <td className="px-3 py-1.5 text-center font-bold" style={{ color: isFinal ? '#10b981' : 'transparent' }}>
                  {isFinal ? '✓' : '·'}
                </td>
              </tr>
            )
          })}
        </tbody>
      </table>
    </div>
  )
}
