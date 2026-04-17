import Link from "next/link";
import Image from "next/image";

const PLAY_STORE =
  "https://play.google.com/store/apps/details?id=com.speedy.speedycustomer";
const APP_STORE =
  "https://apps.apple.com/in/app/the-speedykart/id6523429465";

export function PlayStoreBadge({ className = "" }: { className?: string }) {
  return (
    <Link
      href={PLAY_STORE}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative inline-flex h-[52px] w-[175px] items-center justify-center overflow-hidden rounded-[10px] bg-black transition-opacity hover:opacity-80 ${className}`}
    >
      <Image
        src="/download-from-playstore.png"
        alt="Get it on Google Play"
        width={646}
        height={250}
        className="absolute h-[80px] w-auto max-w-none"
      />
    </Link>
  );
}

export function AppStoreBadge({ className = "" }: { className?: string }) {
  return (
    <Link
      href={APP_STORE}
      target="_blank"
      rel="noopener noreferrer"
      className={`relative inline-flex h-[52px] w-[175px] items-center justify-center overflow-hidden rounded-[10px] transition-opacity hover:opacity-80 ${className}`}
    >
      <Image
        src="/download-from-appstore.png"
        alt="Download on the App Store"
        width={498}
        height={167}
        className="absolute h-[52px] w-auto max-w-none"
      />
    </Link>
  );
}
