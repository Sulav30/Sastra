import Link from "next/link";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { library } from "@fortawesome/fontawesome-svg-core";
import { fas } from "@fortawesome/free-solid-svg-icons";
import { far } from "@fortawesome/free-regular-svg-icons";
import { fab } from "@fortawesome/free-brands-svg-icons";
library.add(fas, far, fab);

export default function Footer() {
  return (
    <>
      <footer className="relative flex flex-col md:flex-row items-center justify-between px-5 py-4 font-serif text-white bg-stone-500 w-full">
        <div className="flex flex-col md:flex-row gap-2 md:gap-5 items-center mb-4 md:mb-0">
          <span>2025 Sastra. All rights reserved.</span>
          <div className="flex gap-2 md:gap-5">
            <span className="hover:underline hover:text-black">
              <Link href="/policy/shipping-policy">Shipping Policy</Link>
            </span>
            <span className="hover:underline hover:text-black">
              <Link href="/policy/refund-policy">Refund Policy</Link>
            </span>
          </div>
        </div>

        <div className="flex items-center gap-5">
          <Link href="https://www.facebook.com/" target="_blank">
            <FontAwesomeIcon
              icon={["fab", "facebook"]}
              className="hover:text-blue-700 h-5 w-5"
            />
          </Link>
          <Link href="https://www.instagram.com/" target="_blank">
            <FontAwesomeIcon
              icon={["fab", "instagram"]}
              className="h-5 w-5 hover:text-pink-600"
            />
          </Link>
          <Link href="https://www.whatsapp.com/" target="_blank">
            <FontAwesomeIcon
              icon={["fab", "whatsapp"]}
              className="h-5 w-5 hover:text-green-900"
            />
          </Link>
          <Link href="https://www.tiktok.com/" target="_blank">
            <FontAwesomeIcon
              icon={["fab", "tiktok"]}
              className="h-5 w-5 hover:text-black"
            />
          </Link>
        </div>
      </footer>
    </>
  );
}
