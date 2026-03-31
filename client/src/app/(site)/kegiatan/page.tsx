import HeroSub from "@/components/SharedComponent/HeroSub";
import EventList from "@/components/Events/EventList";
import Volunteer from "@/components/SharedComponent/Volunteer";
import { Metadata } from "next";
export const metadata: Metadata = {
    title: "Kegiatan | Pramuka Penegak",
    description: "Daftar kegiatan Pramuka Penegak — latihan, perkemahan, lomba, dan berbagai aktivitas seru lainnya.",
};

const Page = () => {
    return (
        <>
            <HeroSub title="Kegiatan Pramuka" />
            <EventList />
            <Volunteer />
        </>
    )
}

export default Page;