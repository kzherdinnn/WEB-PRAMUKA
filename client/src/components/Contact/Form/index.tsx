import React from "react";
import Image from "next/image";
import { Icon } from "@iconify/react";

const ContactForm = () => {
  return (
    <section className="dark:bg-dark pb-24">
      <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) px-4">
        <div className="grid lg:grid-cols-12 grid-cols-1 gap-12 items-center">
          
          <div className="lg:col-span-6 lg:order-1 order-2">
            <h2 className="text-[36px] leading-tight font-bold mb-4 text-midnight_text dark:text-white">Tinggalkan Pesan</h2>
            <p className="text-muted dark:text-white/60 mb-8 max-w-lg">
              Punya pertanyaan seputar keanggotaan, program kerja, atau ingin berkolaborasi? 
              Isi form di bawah ini dan admin kami akan segera merespons Anda.
            </p>
            
            <form className="flex w-full flex-col gap-5">
              <div className="flex gap-5 flex-col sm:flex-row">
                <div className="flex-1 flex flex-col gap-2">
                  <label htmlFor="name" className="text-sm font-medium text-midnight_text dark:text-white">Nama Lengkap *</label>
                  <input id="name" type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors placeholder:text-muted dark:placeholder:text-white/30" required />
                </div>
                <div className="flex-1 flex flex-col gap-2">
                  <label htmlFor="email" className="text-sm font-medium text-midnight_text dark:text-white">Alamat Email *</label>
                  <input id="email" type="email" placeholder="nama@email.com" className="w-full px-4 py-3 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors placeholder:text-muted dark:placeholder:text-white/30" required />
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="subject" className="text-sm font-medium text-midnight_text dark:text-white">Subjek Pesan *</label>
                <select id="subject" className="w-full px-4 py-3 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors" required>
                  <option value="">— Pilih Topik Tujuan —</option>
                  <option value="pendaftaran">Pendaftaran Anggota</option>
                  <option value="kerjasama">Kerjasama & Sponsorship</option>
                  <option value="kegiatan">Informasi Kegiatan</option>
                  <option value="lainnya">Lainnya</option>
                </select>
              </div>

              <div className="flex flex-col gap-2">
                <label htmlFor="message" className="text-sm font-medium text-midnight_text dark:text-white">Isi Pesan *</label>
                <textarea id="message" rows={5} placeholder="Tulis pesan atau pertanyaan Anda di sini..." className="w-full px-4 py-3 rounded-xl border border-border dark:border-dark_border bg-grey dark:bg-dark text-midnight_text dark:text-white focus:outline-none focus:border-primary dark:focus:border-primary transition-colors placeholder:text-muted dark:placeholder:text-white/30 resize-none" required></textarea>
              </div>

              <button type="button" className="bg-primary hover:bg-darkprimary text-white py-3 px-8 rounded-xl font-bold mt-2 transition-all duration-300 shadow-lg shadow-primary/30 flex items-center justify-center gap-2">
                <Icon icon="solar:rocket-bold" className="inline" /> Kirim Pesan
              </button>
            </form>
          </div>
          
          <div className="lg:col-span-6 lg:order-2 order-1 flex justify-center">
            <div className="relative w-full max-w-lg rounded-3xl overflow-hidden shadow-2xl">
              <Image
                src="/images/contact-page/contact.jpg"
                alt="Pramuka Contact Center"
                width={800}
                height={800}
                quality={100}
                className="w-full h-auto object-cover"
              />
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default ContactForm;
