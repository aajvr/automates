import RegexStrip from './RegexStrip'
import TraceBar from './TraceBar'
import DFACanvas from './DFACanvas'
import Legend from './Legend'
import TransitionTable from './TransitionTable'

export default function TabContent({ visible, dfaIndex, dfa, trace, dark }) {
  if (!visible) return null

  const bottomStyle = {
    background: dark ? 'rgba(4,7,22,0.85)' : '#ffffff',
    borderTop: dark ? '1px solid rgba(79,110,247,0.12)' : '1px solid rgba(79,110,247,0.1)',
  }

  return (
    <div className="flex flex-col flex-1 overflow-hidden">
      <RegexStrip dfa={dfa} dark={dark} />
      <TraceBar dfa={dfa} trace={trace} dark={dark} />

      {/* Canvas */}
      <div className="flex flex-1 overflow-hidden min-h-0" style={{ background: dark ? undefined : '#ffffff' }}>
        <div className="flex-1 relative self-stretch min-w-0">
          {/* DFA label overlay */}
          <div className="absolute top-2.5 right-4 z-10 flex items-center gap-2 pointer-events-none select-none">
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5" fill="none">
              <circle cx="8" cy="8" r="7" stroke={dark ? 'rgba(79,110,247,0.4)' : 'rgba(79,110,247,0.3)'} strokeWidth="1.5"/>
              <circle cx="8" cy="8" r="2.5" fill={dark ? 'rgba(79,110,247,0.5)' : 'rgba(79,110,247,0.4)'}/>
            </svg>
            <span
              className="text-[0.47rem] font-bold uppercase tracking-[.15em]"
              style={{ color: dark ? 'rgba(100,140,255,0.5)' : 'rgba(79,110,247,0.45)' }}
            >
              Deterministic Finite Automata (DFA)
            </span>
          </div>
          <DFACanvas dfa={dfa} dfaIndex={dfaIndex} trace={trace} dark={dark} />
        </div>
      </div>

      {/* Bottom: legend + table */}
      <div className="flex-shrink-0 h-[190px] flex overflow-hidden" style={bottomStyle}>
        <Legend showDead={dfaIndex === 0} dark={dark} />
        <TransitionTable dfa={dfa} dfaIndex={dfaIndex} trace={trace} dark={dark} />
      </div>
    </div>
  )
}
