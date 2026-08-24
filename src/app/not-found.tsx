import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center bg-[#06050f px-6 text-center">
            <div>
                <p className="font-mono text-sm text-fuchsia-400">404</p>
                <h1 className="mt-4 font-(family-name:--font-display) text-5xl font-black text-white">Nothing Here.</h1>
                <p className="mt-4 text-white/40">This Page Does Not Exist.</p>
                <Link href='/' className="mt-8 inline-block rounded-full bg-fuchsia-600 px-6 py-3 text-sm font-semibold text-white">
                    Back Home
                </Link>
            </div>
        </main>
    );
}