import { useState, useEffect, useCallback } from 'react'
import Topbar from './components/Topbar'
import Sidebar from './components/Sidebar'
import TabContent from './components/TabContent'
import { DFA_DATA } from './data/dfaData'

const makeInitialTrace = (dfa) => ({ cur: dfa.START, str: '', path: [], done: false })

export default function App() {
  const [dark, setDark] = useState(true)
  const [activeTab, setActiveTab] = useState(0)
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [traces, setTraces] = useState(() => DFA_DATA.map(makeInitialTrace))

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  const updateTrace = useCallback((idx, traceState) => {
    setTraces(prev => prev.map((t, i) => (i === idx ? traceState : t)))
  }, [])

  const clearTrace = useCallback((idx) => {
    setTraces(prev => prev.map((t, i) => (i === idx ? makeInitialTrace(DFA_DATA[idx]) : t)))
  }, [])

  return (
    <div
      className="flex flex-col h-full overflow-hidden font-mono"
      style={dark
        ? {
          background: 'radial-gradient(ellipse 130% 60% at 50% -5%, rgba(79,110,247,0.14) 0%, transparent 65%), #04061a',
          color: '#e8eeff',
        }
        : {
          background: 'radial-gradient(ellipse 120% 50% at 50% -5%, rgba(79,110,247,0.07) 0%, transparent 60%), #f8faff',
          color: '#0a1245',
        }
      }
    >
      <Topbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        dark={dark}
        setDark={setDark}
      />
      <div className="flex flex-1 overflow-hidden min-h-0">
        <Sidebar
          open={sidebarOpen}
          setOpen={setSidebarOpen}
          activeTab={activeTab}
          dfaData={DFA_DATA}
          updateTrace={updateTrace}
          clearTrace={clearTrace}
          dark={dark}
        />
        <div className="flex-1 flex flex-col overflow-hidden min-w-0">
          {DFA_DATA.map((dfa, i) => (
            <TabContent
              key={i}
              visible={i === activeTab}
              dfaIndex={i}
              dfa={dfa}
              trace={traces[i]}
              dark={dark}
            />
          ))}
        </div>
      </div>
    </div>
  )
}
