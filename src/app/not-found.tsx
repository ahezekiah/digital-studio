import Link from "next/link";

export default function NotFound() {
    return (
        <main className="flex min-h-screen items-center justify-center px-6">
            <div className="max-w-xl text-center">
                <p className="font-mono text-sm text-[#c026d3]">404 // PAGE NOT FOUND</p>
                <h1 className="mt-5 text-5xl font-black text-f0eeff]">This Page Doesn&apos;t Exist.</h1>
                <p className="mt-5 leading-relaxed text-[#8b7da8]">
                    The page may have moved or the address may be incorrect.
                </p>
                <Link href='/' className="mt-8 inline-flex rounded-full bg-[#c026d3] px-6 py-3 font-semibold text-white transition-transform hover:-translate-y-1">
                    Back Home
                </Link>
            </div>
        </main>
    );
}