import React from "react";
import Link from "next/link";
import { Icon } from "@iconify/react";

const ContactInfo = () => {
  return (
    <section className="dark:bg-dark pt-8 lg:pb-24 pb-16">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
        <div className="flex md:flex-row flex-col lg:items-center justify-center md:gap-14 gap-8">
          
          <div className="flex sm:flex-row flex-col items-start gap-4">
            <div className="bg-primary/10 w-14 h-14 flex items-center justify-center rounded-full text-primary flex-shrink-0">
              <Icon icon="solar:phone-bold" width="28" height="28" />
            </div>
            <div>
              <span className="text-midnight_text dark:text-white text-xl font-bold block mb-1">Telepon & WhatsApp</span>
              <p className="text-muted dark:text-white/50 text-base max-w-[280px] mb-3">
                Hubungi kami untuk informasi seputar pendaftaran atau kegiatan Pramuka.
              </p>
              <Link href="https://wa.me/6281234567890" target="_blank" className="text-primary text-base font-medium flex items-center gap-2 hover:text-darkprimary transition-colors">
                +62 812-3456-7890
                <Icon icon="solar:arrow-right-linear" width="18" height="18" />
              </Link>
            </div>
          </div>

          <div className="flex sm:flex-row flex-col items-start gap-4">
            <div className="bg-primary/10 w-14 h-14 flex items-center justify-center rounded-full text-primary flex-shrink-0">
              <Icon icon="solar:letter-bold" width="28" height="28" />
            </div>
            <div>
              <span className="text-midnight_text dark:text-white text-xl font-bold block mb-1">Email Resmi</span>
              <p className="text-muted dark:text-white/50 text-base max-w-[280px] mb-3">
                Kirimkan surat atau proposal kegiatan melalui email resmi kami.
              </p>
              <Link href="mailto:info@pramuka.or.id" className="text-primary text-base font-medium flex items-center gap-2 hover:text-darkprimary transition-colors">
                info@pramuka.or.id
                <Icon icon="solar:arrow-right-linear" width="18" height="18" />
              </Link>
            </div>
          </div>
          
          <div className="flex sm:flex-row flex-col items-start gap-4">
            <div className="bg-primary/10 w-14 h-14 flex items-center justify-center rounded-full text-primary flex-shrink-0">
              <Icon icon="solar:map-point-bold" width="28" height="28" />
            </div>
            <div>
              <span className="text-midnight_text dark:text-white text-xl font-bold block mb-1">Sekretariat</span>
              <p className="text-muted dark:text-white/50 text-base max-w-[280px] mb-3">
                Gedung Kwartir Cabang, Jl. Pramuka Raya No. 1, Jakarta 12345
              </p>
              <Link href="#map" className="text-primary text-base font-medium flex items-center gap-2 hover:text-darkprimary transition-colors">
                Lihat di Maps
                <Icon icon="solar:arrow-right-linear" width="18" height="18" />
              </Link>
            </div>
          </div>

        </div>

        <div id="map" className="md:pt-24 pt-16 md:pb-28 pb-8">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126938.16368361517!2d106.75932591605622!3d-6.155459345279619!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e69f43f11d9d963%3A0xc3f60b4a441e88e8!2sMonumen%20Nasional!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid" 
            width="100%" 
            height="480" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade" 
            className="rounded-2xl shadow-lg border border-border dark:border-dark_border bg-grey dark:bg-darkmode"
          />
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;
