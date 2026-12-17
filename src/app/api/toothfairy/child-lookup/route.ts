import { NextResponse } from 'next/server'

export async function GET() {
  return NextResponse.json(
    { error: 'This legacy endpoint has been retired. Tooth Fairy Bank runs at https://toothfairybank.com.' },
    { status: 410, headers: { 'Cache-Control': 'no-store' } },
  )
}
