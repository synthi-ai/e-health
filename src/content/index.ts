// Assembles the NHDB content exactly like NHDB.dc.html's componentDidMount:
//   C = { fr, en }
//   P = { fr: { ...pagesFr, ledger: ledgerFr }, en: { ...pagesEn, ledger: ledgerEn } }
import fr from './synthi-fr'
import en from './synthi-en'
import pf from './synthi-pages-fr'
import pe from './synthi-pages-en'
import lf from './synthi-ledger-fr'
import le from './synthi-ledger-en'

export type Lang = 'fr' | 'en'

/* eslint-disable @typescript-eslint/no-explicit-any */
export const C: Record<Lang, any> = { fr, en }
export const P: Record<Lang, any> = {
  fr: { ...pf, ledger: lf },
  en: { ...pe, ledger: le },
}

// Ordered list of pages used for the "next page" CTA and nav.
export const PAGE_ORDER = [
  'home', 'platform', 'ledger', 'intel', 'solutions', 'actors',
  'vericare', 'vitalis', 'data', 'research', 'resources', 'about', 'contact',
] as const

// Route path for a given page id (home → "/").
export function pathForPage(id: string): string {
  return id === 'home' ? '/' : `/${id}`
}

// Page id for a given pathname.
export function pageForPath(pathname: string): string {
  const seg = pathname.replace(/^\//, '').split('/')[0]
  return seg === '' ? 'home' : seg
}
