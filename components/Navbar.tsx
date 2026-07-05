import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between border-b px-8 py-5">
      <h1 className="text-2xl font-bold text-blue-600">
        TaskFlow
      </h1>

      <div className="flex gap-4">
        <Link href="/login">
          <button className="rounded-lg px-4 py-2 hover:bg-gray-100">
            Login
          </button>
        </Link>

        <Link href="/register">
          <button className="rounded-lg bg-blue-600 px-4 py-2 text-white hover:bg-blue-700">
            Register
          </button>
        </Link>
      </div>
    </nav>
  );
}