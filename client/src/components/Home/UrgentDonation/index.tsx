"use client"

import DonationFormContext from "@/app/context/donationContext";
import Link from "next/link"
import { useContext } from "react";

const UrgentDonation = () => {
    const donationInfo = useContext(DonationFormContext);
    return (
        <section className=" bg-[url('/images/background/donate-banner.jpg')] bg-cover sm:py-52 lg:py-28 py-16 bg-no-repeat">
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) px-4">
                <div className="bg-white dark:bg-dark max-w-29 w-full px-10 py-14 rounded-lg text-center mx-auto" data-aos="fade-right">
                    <h3 className="sm:text-2xl text-lg font-bold mb-5">
                        Ayo Bergabung dengan Gerakan Pramuka
                    </h3>
                    <p className="text-muted dark:text-white/60 sm:text-base text-sm mb-7">
                    Kami mengajak kamu untuk bergabung dan mengembangkan karakter, kepemimpinan, serta jiwa sosial yang tinggi bagi bangsa dan negara.
                    </p>
                    <Link href="/daftar" className="bg-linear-to-r from-primary to-secondary px-7 border text-sm font-semibold text-white border-transparent py-4 rounded-sm hover:from-transparent hover:to-transparent  hover:border-primary hover:text-primary inline-block">
                        Daftar Sekarang
                    </Link>
                </div>
            </div>
        </section>
    )
}

export default UrgentDonation;