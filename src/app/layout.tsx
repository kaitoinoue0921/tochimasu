import type { Metadata } from 'next'
import Link from 'next/link'
import './globals.css'
import 'katex/dist/katex.min.css'

export const metadata: Metadata = {
  title: 'とちます！ - 栃木県公立入試 数学スパルタ特訓 -',
  description: '栃木県立高校入試の数学をステップバイステップで解くサイトです。適当にポチポチすると激しく罵倒されます。',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ja">
      <body className={`bg-slate-50 dark:bg-slate-900 text-slate-900 dark:text-slate-100 min-h-screen flex flex-col transition-colors duration-300`}>
        <header className="sticky top-0 z-40 bg-emerald-600 dark:bg-emerald-800 text-white px-4 py-3 shadow-md transition-colors duration-300">
          <div className="max-w-4xl mx-auto flex items-center justify-between">
            <h1 className="text-xl font-black tracking-wider">🔥 とちます！ <span className="hidden sm:inline text-sm font-normal ml-2 opacity-80">栃木県公立入試 スパルタ特訓</span></h1>
            <nav className="flex items-center gap-3 sm:gap-4 text-sm sm:text-base">
              <Link href="/review" className="text-emerald-100 hover:text-white transition-colors font-bold whitespace-nowrap">復習</Link>
              <Link href="/topics" className="text-emerald-100 hover:text-white transition-colors font-bold whitespace-nowrap">分野別</Link>
              <Link href="/weak" className="text-emerald-100 hover:text-white transition-colors font-bold whitespace-nowrap">苦手</Link>
              <Link href="/" className="text-emerald-100 hover:text-white transition-colors font-bold whitespace-nowrap">ホーム</Link>
            </nav>
          </div>
        </header>
        <main className="flex-1 max-w-4xl w-full mx-auto p-4 md:p-8">
          {children}
        </main>
        <footer className="bg-slate-800 dark:bg-slate-950 text-slate-400 dark:text-slate-500 text-center p-4 text-sm mt-8 transition-colors duration-300">
          <p className="mb-1"><a href="https://kaitoinoue0921.github.io/" className="underline underline-offset-4 hover:text-white">← 小さな実験室のトップへ</a></p>
          &copy; 2026 Tochigi Math Step-by-Step
        </footer>
      </body>
    </html>
  )
}
