import Link from 'next/link';
import { Icon } from '@iconify/react';

const Logo: React.FC = () => {
  return (
    <Link href="/" className="flex items-center gap-2 group">
      {/* Trefoil icon (Pramuka symbol approximated) */}
      <div className="w-10 h-10 rounded-full bg-linear-to-br from-primary to-secondary flex items-center justify-center text-white font-black text-lg shadow-md group-hover:scale-110 transition-transform">
        <Icon icon="mdi:fleur-de-lis" className="text-xl" />
      </div>
      <div className="flex flex-col leading-none">
        <span className="font-black text-midnight_text dark:text-white text-base tracking-tight">PRAMUKA</span>
        <span className="text-[10px] font-medium text-primary uppercase tracking-widest">Penegak Ambalan</span>
      </div>
    </Link>
  );
};

export default Logo;
