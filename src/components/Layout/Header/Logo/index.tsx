import { getImagePrefix } from "@/utils/util";
import Image from "next/image";
import Link from "next/link";

const Logo: React.FC = () => {
  return (
    <Link href="/" className="flex items-center">
      <div className="relative w-[170px] h-[50px]">
        <Image
          src={`${getImagePrefix()}images/logo/logo.png`}
          alt="Logo"
          fill
          className="object-contain"
          priority
        />
      </div>
    </Link>
  );
};

export default Logo;
