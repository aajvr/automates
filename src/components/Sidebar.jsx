import { useState, useCallback } from 'react'
import PDAModal from './PDAModal'
import CFGModal from './CFGModal'

function ChevronIcon({ open }) {
  return (
    <svg
      viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
      className={`w-3.5 h-3.5 transition-transform duration-300 ${open ? '' : 'rotate-180'}`}
    >
      <polyline points="15 18 9 12 15 6" />
    </svg>
  )
}

function SectionLabel({ children, icon, dark }) {
  return (
    <div className="flex items-center gap-2 text-[0.65rem] uppercase tracking-[.14em] font-bold"
      style={{ color: dark ? 'rgba(100,145,255,0.7)' : 'rgba(79,110,247,0.7)' }}>
      {icon && <span className="flex-shrink-0">{icon}</span>}
      {children}
      <span className="flex-1 h-px" style={{ background: dark ? 'rgba(79,110,247,0.18)' : 'rgba(79,110,247,0.15)' }} />
    </div>
  )
}

function runDFA(dfa, dfaIndex, s) {
  const cleaned = s.replace(dfaIndex === 0 ? /[^ab]/g : /[^01]/g, '')
  if (!cleaned) return null
  let cur = dfa.START
  const path = [cur]
  for (const ch of cleaned) {
    cur = dfaIndex === 0 ? dfa.T[cur][ch] : dfa.T[cur][parseInt(ch)]
    path.push(cur)
  }
  return { ok: dfa.ACC.has(cur), cur, path, str: cleaned }
}

function InputRow({ dfaIndex, rowIndex, dfa, value, onChange, result, updateTrace, dark }) {
  const handleTrace = () => {
    if (!result) return
    updateTrace(dfaIndex, { cur: result.cur, str: result.str, path: result.path, done: true })
  }

  const inputStyle = {
    background: dark ? 'rgba(4,6,26,0.7)' : 'rgba(255,255,255,0.8)',
    color: dark ? '#e0e8ff' : '#0a1245',
    border: !result
      ? dark ? '1px solid rgba(79,110,247,0.2)' : '1px solid rgba(79,110,247,0.18)'
      : result.ok
      ? '1px solid rgba(16,185,129,0.5)'
      : '1px solid rgba(239,68,68,0.5)',
    outline: 'none',
    borderRadius: '6px',
    padding: '6px 10px',
    fontSize: '0.82rem',
    fontFamily: 'inherit',
    width: '100%',
    transition: 'border-color 0.15s, box-shadow 0.15s',
    ...(result?.ok && { background: dark ? 'rgba(4,55,35,0.3)' : 'rgba(220,252,231,0.6)' }),
    ...(!result?.ok && result && { background: dark ? 'rgba(55,4,4,0.3)' : 'rgba(254,226,226,0.6)' }),
  }

  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center gap-2">
        <span className="text-[0.68rem] w-4 text-right flex-shrink-0 select-none"
          style={{ color: dark ? 'rgba(80,120,255,0.4)' : 'rgba(79,110,247,0.4)' }}>
          {rowIndex + 1}
        </span>
        <input
          type="text"
          value={value}
          placeholder={dfa.placeholder}
          onChange={e => onChange(rowIndex, e.target.value)}
          onKeyDown={e => e.key === 'Enter' && onChange(rowIndex, value, true)}
          style={inputStyle}
          onFocus={e => { e.target.style.boxShadow = '0 0 0 3px rgba(79,110,247,0.15), 0 0 12px rgba(79,110,247,0.1)'; e.target.style.borderColor = 'rgba(79,110,247,0.5)' }}
          onBlur={e => { e.target.style.boxShadow = 'none' }}
        />
      </div>

      {result && (
        <div className="flex items-center gap-2 ml-6">
          <span
            className="text-[0.65rem] font-bold px-2.5 py-0.5 rounded-full"
            style={result.ok
              ? { background: 'rgba(16,185,129,0.12)', color: '#10b981', border: '1px solid rgba(16,185,129,0.25)' }
              : { background: 'rgba(239,68,68,0.1)', color: '#ef4444', border: '1px solid rgba(239,68,68,0.25)' }}
          >
            {result.ok ? '✓ ACCEPTED' : '✗ REJECTED'}
          </span>
          <button
            onClick={handleTrace}
            className="text-[0.65rem] font-bold px-2.5 py-0.5 rounded transition-all duration-150"
            style={{
              background: 'rgba(79,110,247,0.1)',
              color: dark ? '#7fa0ff' : '#4f6ef7',
              border: '1px solid rgba(79,110,247,0.25)',
            }}
            onMouseEnter={e => { e.currentTarget.style.background = 'rgba(79,110,247,0.2)' }}
            onMouseLeave={e => { e.currentTarget.style.background = 'rgba(79,110,247,0.1)' }}
          >
            ⟶ Trace
          </button>
        </div>
      )}
    </div>
  )
}

function BatchPanel({ dfaIndex, dfa, updateTrace, clearTrace, dark }) {
  const [values, setValues] = useState(['', '', '', '', ''])
  const [results, setResults] = useState([null, null, null, null, null])

  const handleChange = useCallback((i, raw, forceVerify = false) => {
    const cleaned = raw.replace(dfaIndex === 0 ? /[^ab]/g : /[^01]/g, '')
    setValues(prev => prev.map((v, j) => j === i ? cleaned : v))
    if (!forceVerify) {
      setResults(prev => prev.map((r, j) => j === i ? null : r))
    } else {
      const res = runDFA(dfa, dfaIndex, cleaned)
      setResults(prev => prev.map((r, j) => j === i ? res : r))
    }
  }, [dfaIndex, dfa])

  const verifyAll = useCallback(() => {
    setResults(values.map(v => runDFA(dfa, dfaIndex, v)))
    setValues(prev => prev.map(v => v.replace(dfaIndex === 0 ? /[^ab]/g : /[^01]/g, '')))
  }, [values, dfaIndex, dfa])

  const clearAll = useCallback(() => {
    setValues(['', '', '', '', ''])
    setResults([null, null, null, null, null])
    clearTrace(dfaIndex)
  }, [dfaIndex, clearTrace])

  return (
    <div className="flex flex-col gap-3">
      <SectionLabel dark={dark} icon={
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '13px', height: '13px' }}>
          <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
          <rect x="3" y="14" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/>
        </svg>
      }>Batch Testing</SectionLabel>

      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-[0.68rem]" style={{ color: dark ? 'rgba(100,140,255,0.45)' : 'rgba(79,110,247,0.5)' }}>
          Language:
        </span>
        <span
          className="text-[0.75rem] font-bold px-2.5 py-0.5 rounded-full"
          style={{
            background: 'rgba(79,110,247,0.1)',
            color: dark ? '#60a5fa' : '#2563eb',
            border: '1px solid rgba(79,110,247,0.25)',
          }}
        >
          [{dfa.alpha.join(', ')}]
        </span>
      </div>

      <div className="flex flex-col gap-2.5">
        {[0, 1, 2, 3, 4].map(i => (
          <InputRow
            key={i}
            dfaIndex={dfaIndex}
            rowIndex={i}
            dfa={dfa}
            value={values[i]}
            onChange={handleChange}
            result={results[i]}
            updateTrace={updateTrace}
            dark={dark}
          />
        ))}
      </div>

      <div className="flex gap-2">
        <button
          onClick={verifyAll}
          className="flex-1 py-2 rounded-lg text-[0.78rem] font-bold text-white transition-all duration-200 btn-gradient flex items-center justify-center gap-1.5"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" className="w-3.5 h-3.5"><polygon points="5 3 19 12 5 21 5 3"/></svg>
          Verify All
        </button>
        <button
          onClick={clearAll}
          className="flex-1 py-2 rounded-lg text-[0.78rem] font-bold transition-all duration-200"
          style={{
            background: dark ? 'rgba(79,110,247,0.06)' : 'rgba(79,110,247,0.04)',
            color: dark ? 'rgba(140,170,255,0.8)' : 'rgba(79,110,247,0.8)',
            border: dark ? '1px solid rgba(79,110,247,0.18)' : '1px solid rgba(79,110,247,0.15)',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(79,110,247,0.12)' }}
          onMouseLeave={e => { e.currentTarget.style.background = dark ? 'rgba(79,110,247,0.06)' : 'rgba(79,110,247,0.04)' }}
        >
          Clear
        </button>
      </div>
    </div>
  )
}

export default function Sidebar({ open, setOpen, activeTab, dfaData, updateTrace, clearTrace, dark }) {
  const [pdaOpen, setPdaOpen] = useState(false)
  const [cfgOpen, setCfgOpen] = useState(false)

  const sidebarStyle = dark
    ? {
      background: 'rgba(5,9,28,0.85)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(79,110,247,0.14)',
      boxShadow: '2px 0 30px rgba(0,0,0,0.4)',
    }
    : {
      background: 'rgba(240,245,255,0.9)',
      backdropFilter: 'blur(20px)',
      WebkitBackdropFilter: 'blur(20px)',
      borderRight: '1px solid rgba(79,110,247,0.12)',
      boxShadow: '2px 0 20px rgba(79,110,247,0.06)',
    }

  return (
    <div
      className="flex-shrink-0 relative flex flex-col transition-all duration-300 ease-in-out overflow-hidden"
      style={{
        ...sidebarStyle,
        width: open ? '310px' : '0',
      }}
    >
      <div className="w-[310px] flex flex-col h-full overflow-y-auto overflow-x-hidden p-4 gap-5">
        {dfaData.map((dfa, idx) => (
          <div
            key={idx}
            style={{ display: idx === activeTab ? 'flex' : 'none' }}
            className="flex-col gap-5"
          >
            <BatchPanel
              dfaIndex={idx}
              dfa={dfa}
              updateTrace={updateTrace}
              clearTrace={clearTrace}
              dark={dark}
            />

            <div className="flex flex-col gap-3">
              <SectionLabel dark={dark} icon={
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ width: '13px', height: '13px' }}>
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
              }>Context-Free Grammar</SectionLabel>

              {/* View CFG button */}
              <button
                onClick={() => setCfgOpen(true)}
                className="w-full py-2.5 rounded-lg text-[0.78rem] font-bold flex items-center justify-center gap-2 transition-all duration-200"
                style={{
                  background: dark
                    ? 'linear-gradient(135deg, rgba(79,110,247,0.12) 0%, rgba(139,92,246,0.1) 100%)'
                    : 'linear-gradient(135deg, rgba(79,110,247,0.08) 0%, rgba(139,92,246,0.06) 100%)',
                  color: dark ? '#7fa0ff' : '#4f6ef7',
                  border: dark
                    ? '1px solid rgba(79,110,247,0.28)'
                    : '1px solid rgba(79,110,247,0.22)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = dark
                    ? 'linear-gradient(135deg, rgba(79,110,247,0.22) 0%, rgba(139,92,246,0.18) 100%)'
                    : 'linear-gradient(135deg, rgba(79,110,247,0.14) 0%, rgba(139,92,246,0.1) 100%)'
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,110,247,0.2)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = dark
                    ? 'linear-gradient(135deg, rgba(79,110,247,0.12) 0%, rgba(139,92,246,0.1) 100%)'
                    : 'linear-gradient(135deg, rgba(79,110,247,0.08) 0%, rgba(139,92,246,0.06) 100%)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
                </svg>
                View CFG
              </button>

              {/* View PDA button */}
              <button
                onClick={() => setPdaOpen(true)}
                className="w-full py-2.5 rounded-lg text-[0.78rem] font-bold flex items-center justify-center gap-2 transition-all duration-200"
                style={{
                  background: dark
                    ? 'linear-gradient(135deg, rgba(79,110,247,0.12) 0%, rgba(139,92,246,0.1) 100%)'
                    : 'linear-gradient(135deg, rgba(79,110,247,0.08) 0%, rgba(139,92,246,0.06) 100%)',
                  color: dark ? '#7fa0ff' : '#4f6ef7',
                  border: dark
                    ? '1px solid rgba(79,110,247,0.28)'
                    : '1px solid rgba(79,110,247,0.22)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.background = dark
                    ? 'linear-gradient(135deg, rgba(79,110,247,0.22) 0%, rgba(139,92,246,0.18) 100%)'
                    : 'linear-gradient(135deg, rgba(79,110,247,0.14) 0%, rgba(139,92,246,0.1) 100%)'
                  e.currentTarget.style.boxShadow = '0 4px 14px rgba(79,110,247,0.2)'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.background = dark
                    ? 'linear-gradient(135deg, rgba(79,110,247,0.12) 0%, rgba(139,92,246,0.1) 100%)'
                    : 'linear-gradient(135deg, rgba(79,110,247,0.08) 0%, rgba(139,92,246,0.06) 100%)'
                  e.currentTarget.style.boxShadow = 'none'
                }}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="w-4 h-4">
                  <circle cx="11" cy="11" r="8" />
                  <line x1="21" y1="21" x2="16.65" y2="16.65" />
                </svg>
                View PDA Diagram
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* CFG Modal */}
      <CFGModal
        open={cfgOpen}
        onClose={() => setCfgOpen(false)}
        dfa={dfaData[activeTab]}
        dfaIndex={activeTab}
        dark={dark}
      />

      {/* PDA Modal */}
      <PDAModal
        open={pdaOpen}
        onClose={() => setPdaOpen(false)}
        dfaIndex={activeTab}
        dark={dark}
      />

      {/* Toggle button */}
      <button
        onClick={() => setOpen(o => !o)}
        title="Toggle panel"
        className="absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-5 h-12 rounded-r-lg flex items-center justify-center transition-all duration-150"
        style={{
          background: 'linear-gradient(135deg, #4f6ef7 0%, #7c3aed 100%)',
          boxShadow: '3px 0 12px rgba(79,110,247,0.45)',
          color: '#fff',
        }}
      >
        <ChevronIcon open={open} />
      </button>
    </div>
  )
}
