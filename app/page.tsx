'use client'

import { useEffect, useState } from 'react'
import { competitors } from '@/lib/competitors'

type CompetitorResult = {
  name: string
  url: string
  category: string
  data: {
    status: string
    hasAkcio?: boolean
    hasUjTermek?: boolean
    hasSzallitas?: boolean
    productCount?: number
    lastChecked?: string
  }
}

export default function Home() {
  const [results, setResults] = useState<CompetitorResult[]>([])
  const [loading, setLoading] = useState(true)
  const [lastRefresh, setLastRefresh] = useState('')

  const fetchData = async () => {
    setLoading(true)
    const res = await fetch('/api/scrape')
    const data = await res.json()
    setResults(data)
    setLastRefresh(new Date().toLocaleString('hu-HU'))
    setLoading(false)
  }

  useEffect(() => { fetchData() }, [])

  return (
    <main className="max-w-6xl mx-auto px-4 py-10">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-white">🌸 Versenytar Radar</h1>
          <p className="text-gray-400 mt-1">szecsidekor.hu · Művirág & Virágkötészet piac</p>
        </div>
        <button
          onClick={fetchData}
          className="bg-pink-600 hover:bg-pink-700 text-white px-5 py-2 rounded-lg text-sm font-medium transition"
        >
          🔄 Frissítés
        </button>
      </div>

      {lastRefresh && (
        <p className="text-gray-500 text-xs mb-6">Utolsó frissítés: {lastRefresh}</p>
      )}

      {/* Your shop card */}
      <div className="bg-pink-950 border border-pink-800 rounded-2xl p-5 mb-8">
        <div className="flex items-center gap-3">
          <span className="text-2xl">🏪</span>
          <div>
            <p className="text-pink-300 text-xs font-semibold uppercase tracking-wider">A Te webshopod</p>
            <h2 className="text-white text-xl font-bold">Szecsidekor.hu</h2>
            <p className="text-gray-400 text-sm">Egyedi selyemvirág és művirág · Shoprenter platform</p>
          </div>
        </div>
      </div>

      {/* Competitors grid */}
      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {competitors.map((c) => (
            <div key={c.name} className="bg-gray-900 rounded-2xl p-5 animate-pulse">
              <div className="h-4 bg-gray-700 rounded w-1/2 mb-3"></div>
              <div className="h-3 bg-gray-800 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-800 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {results.map((r) => (
            <div key={r.name} className="bg-gray-900 border border-gray-800 rounded-2xl p-5 hover:border-pink-700 transition">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="text-white font-bold text-lg">{r.name}</h3>
                  <p className="text-gray-500 text-xs mt-0.5">{r.category}</p>
                </div>
                <span className={`text-xs px-2 py-1 rounded-full font-medium ${r.data.status === 'ok' ? 'bg-green-900 text-green-400' : 'bg-red-900 text-red-400'}`}>
                  {r.data.status === 'ok' ? '● Elérhető' : '● Hiba'}
                </span>
              </div>

              {r.data.status === 'ok' && (
                <div className="space-y-2 mt-4">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${r.data.hasAkcio ? 'bg-yellow-400' : 'bg-gray-700'}`}></span>
                    <span className={`text-sm ${r.data.hasAkcio ? 'text-yellow-300' : 'text-gray-600'}`}>
                      {r.data.hasAkcio ? '⚡ Akció aktív' : 'Nincs akció'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${r.data.hasUjTermek ? 'bg-blue-400' : 'bg-gray-700'}`}></span>
                    <span className={`text-sm ${r.data.hasUjTermek ? 'text-blue-300' : 'text-gray-600'}`}>
                      {r.data.hasUjTermek ? '🆕 Új termék jelezve' : 'Nincs új termék'}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${r.data.hasSzallitas ? 'bg-green-400' : 'bg-gray-700'}`}></span>
                    <span className={`text-sm ${r.data.hasSzallitas ? 'text-green-300' : 'text-gray-600'}`}>
                      {r.data.hasSzallitas ? '🚚 Ingyenes szállítás' : 'Nincs ingyenes szállítás'}
                    </span>
                  </div>
                </div>
              )}

              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 block text-center text-xs text-pink-400 hover:text-pink-300 border border-pink-900 hover:border-pink-700 rounded-lg py-1.5 transition"
              >
                Megnyitás →
              </a>
            </div>
          ))}
        </div>
      )}

      <p className="text-center text-gray-700 text-xs mt-12">
        Versenytar Radar · szecsidekor.hu · {new Date().getFullYear()}
      </p>
    </main>
  )
}
