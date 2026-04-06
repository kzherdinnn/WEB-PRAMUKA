"use client"
import Link from "next/link"
import { useEffect, useState } from "react"
import { Icon } from "@iconify/react"

export const DocNavigation = () => {

    const [navItem, setNavItem] = useState("pengantar");

    function getNavItem(item: string) {
        setNavItem(item)
    }

    useEffect(() => {
    }, [navItem])

    const DocsNav = [
        {
            id: 1,
            navItem: "Pengantar Pramuka",
            icon: "solar:tent-bold",
            hash: "pengantar"
        },
        {
            id: 2,
            navItem: "Cara Pendaftaran",
            icon: "solar:document-add-bold",
            hash: "pendaftaran"
        },
        {
            id: 3,
            navItem: "Alur Persetujuan",
            icon: "solar:checklist-minimalistic-bold",
            hash: "alur"
        },
        {
            id: 4,
            navItem: "Keanggotaan & Hak",
            icon: "solar:card-2-bold",
            hash: "keanggotaan"
        },
        {
            id: 5,
            navItem: "Tri Satya & Dasa Darma",
            icon: "solar:diploma-bold",
            hash: "trisatya"
        },
        {
            id: 6,
            navItem: "Tingkatan Penegak",
            icon: "solar:medal-ribbons-star-bold",
            hash: "tingkatan"
        },
        {
            id: 7,
            navItem: "FAQ",
            icon: "solar:question-circle-bold",
            hash: "faq"
        },
    ]

    return (
        <div className="flex flex-col gap-0.5 mt-4 items-start fixed pe-4" >
            {
                DocsNav.map((item) => {
                    return (
                        <Link
                            key={item.id}
                            href={`#${item.hash}`}
                            onClick={() => getNavItem(item.hash)}
                            className={`py-2.5 hover:bg-primary/20 hover:text-primary dark:hover:text-primary xl:min-w-60 lg:min-w-52 min-w-full px-4 rounded-md text-midnight_text text-sm font-medium flex items-center gap-2 ${item.hash === navItem ? "bg-primary text-white hover:bg-primary! hover:text-white! dark:hover:text-white" : "dark:text-white"}`}
                        >
                            <Icon icon={item.icon} className="text-base flex-shrink-0" />
                            {item.navItem}
                        </Link>
                    )
                })
            }
        </div>
    )
}