import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="w-full px-8 py-4 border-b flex gap-6 bg-gray-50">
      <Link href="/" className="font-semibold hover:text-blue-600">
        Home
      </Link>

      <Link href="/dashboard" className="font-semibold hover:text-blue-600">
        Dashboard
      </Link>

      <Link href="/drivers" className="font-semibold hover:text-blue-600">
        Drivers
      </Link>

      <Link href="/payments" className="font-semibold hover:text-blue-600">
        Payments
      </Link>
    </nav>
  );
}
