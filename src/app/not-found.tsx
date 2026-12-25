import Link from 'next/link'
import { BRAND } from '@/data/brand'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0a0a0a] px-6 text-center text-[#f5f0eb]">
      <img
        src={BRAND.logoTransparent}
        alt="Empire Lebuu"
        width={BRAND.logoWidth}
        height={BRAND.logoHeight}
        className="w-28 object-contain opacity-85"
      />
      <p className="el-eyebrow mt-8">Page introuvable</p>
      <h1 className="font-display mt-3 text-4xl text-[#f5f0eb]">404</h1>
      <p className="mt-3 max-w-sm text-sm text-[#9c9084]">
        La pièce ou la page demandée n’est plus dans le showroom.
      </p>
      <Link href="/" className="el-btn-gold mt-7">
        Retour au showroom
      </Link>
    </main>
  )
}
