import { DocNavigation } from "./DocNavigation"
import { Pengantar } from "./Pengantar"
import { CaraPendaftaran } from "./CaraPendaftaran"
import { AlurPersetujuan } from "./AlurPersetujuan"
import { Keanggotaan } from "./Keanggotaan"
import { TriSatya } from "./TriSatya"
import { TingkatanPenegak } from "./TingkatanPenegak"
import { FAQ } from "./FAQ"


export const Documentation = () => {
    return (
        <div className="dark:bg-dark" >
            <div className="container mx-auto lg:max-w-(--breakpoint-xl) md:max-w-(--breakpoint-md) p-6 lg:mt-28 mt-16 pt-10!">
                <div className="grid grid-cols-12 gap-6">
                    <div className="lg:col-span-3 col-span-12 lg:block hidden">
                        <DocNavigation />
                    </div>
                    <div className="lg:col-span-9 col-span-12">
                        <Pengantar />
                        <CaraPendaftaran />
                        <AlurPersetujuan />
                        <Keanggotaan />
                        <TriSatya />
                        <TingkatanPenegak />
                        <FAQ />
                    </div>
                </div>
            </div>
        </div>
    )
}