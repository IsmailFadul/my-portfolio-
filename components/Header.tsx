import Link from "next/link";

export default function Header() {
    return (
        <header className="bg-rose-700 backdrop-blur-none p-2 flex w-full justify-between">
            <Link href={'/'}>Ismail</Link>
            <nav className="">
                <Link 
                className=""
                href={'/contact'}>Contact</Link>
            </nav>
        </header>
    );
}