import { NextResponse } from 'next/server'
import { competitors } from '@/lib/competitors'

async function fetchCompetitorData(url: string) {
  try {
    const res = await fetch(url, {
      headers: { 'User-Agent': 'Mozilla/5.0 (compatible; CompetitorRadar/1.0)' },
      next: { revalidate: 3600 }
    })
    const html = await res.text()
    
    // Extract title
    const titleMatch = html.match(/<title[^>]*>([^<]+)<\/title>/i)
    const title = titleMatch ? titleMatch[1].trim() : ''

    // Check for sale/akció keywords
    const lowerHtml = html.toLowerCase()
    const hasAkcio = lowerHtml.includes('akció') || lowerHtml.includes('akcio') || lowerHtml.includes('leárazás') || lowerHtml.includes('sale')
    const hasUjTermek = lowerHtml.includes('új termék') || lowerHtml.includes('uj termek') || lowerHtml.includes('legújabb') || lowerHtml.includes('new')
    const hasSzallitas = lowerHtml.includes('ingyenes szállítás') || lowerHtml.includes('ingyenes szallitas')

    // Count approximate product mentions
    const productMatches = html.match(/class="[^"]*product[^"]*"/gi) || []

    return {
      title,
      hasAkcio,
      hasUjTermek,
      hasSzallitas,
      productCount: productMatches.length,
      lastChecked: new Date().toISOString(),
      status: 'ok'
    }
  } catch {
    return { status: 'error', lastChecked: new Date().toISOString() }
  }
}

export async function GET() {
  const results = await Promise.all(
    competitors.map(async (c) => ({
      ...c,
      data: await fetchCompetitorData(c.url)
    }))
  )
  return NextResponse.json(results)
}
