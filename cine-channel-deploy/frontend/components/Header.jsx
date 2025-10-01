import Link from 'next/link';

export default function Header() {
  return (
    <header className="w-full py-4 px-6 flex items-center justify-between bg-white border-b">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-tr from-yellow-400 to-red-500 rounded-full flex items-center justify-center">
          <span className="font-black text-black">CC</span>
        </div>
        <span className="font-semibold text-lg">CINE-CHANNEL</span>
      </div>
      <nav className="flex items-center gap-4">
        <Link href="/auth/login"><a className="text-sm">Accedi</a></Link>
        <Link href="/auth/register"><a className="text-sm font-medium px-3 py-1 rounded bg-black text-white">Registrati</a></Link>
      </nav>
    </header>
  );
}
