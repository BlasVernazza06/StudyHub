import Link from "next/link";

export default function LandingPage() {
  return (
    <div>
      hola
      <Link
        href={'/auth/login'}
        className="bg-red-500 p-2 rounded-lg "
      >
        ir a login
      </Link>
    </div>
  );
}
