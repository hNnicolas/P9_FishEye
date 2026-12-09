import Image from "next/image";
import Link from "next/link";

export default function SiteLogo() {
  return (
    <Link href="/" className="inline-block rounded">
      <Image
        src="/logo.png"
        alt="Fisheye, retour à l'accueil"
        width={200}
        height={50}
        priority
        className="h-auto w-36 sm:w-48"
      />
    </Link>
  );
}
