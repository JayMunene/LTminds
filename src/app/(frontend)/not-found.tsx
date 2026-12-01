import Link from "next/link"

export default function NotFound() {
  return (
    <main className="grid min-h-dvh place-items-center bg-forest px-6 text-center text-ivory">
      <div>
        <p className="eyebrow !text-gold-light">Error 404</p>
        <h1 className="mt-4 font-serif text-5xl sm:text-7xl">This page could not be found.</h1>
        <p className="mx-auto mt-4 max-w-md text-ivory/70">It may have moved, or the address may be mistyped.</p>
        <Link href="/" className="mt-8 inline-flex rounded-full bg-gold-light px-7 py-3.5 text-sm font-medium text-deep transition hover:bg-ivory">Back to Home</Link>
      </div>
    </main>
  )
}
