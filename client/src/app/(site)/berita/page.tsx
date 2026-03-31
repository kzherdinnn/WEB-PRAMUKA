import React from "react";
import BlogList from "@/components/Blog/BlogList";
import HeroSub from "@/components/SharedComponent/HeroSub";
import Volunteer from "@/components/SharedComponent/Volunteer";
import { Metadata } from "next";
export const metadata: Metadata = {
  title: "Berita & Artikel | Pramuka Penegak",
  description: "Baca berita terbaru, pengumuman, dan artikel edukatif seputar dunia Pramuka.",
};

const BlogPage = () => {
    return (
        <>
            <HeroSub title="Berita & Artikel" />
            <BlogList />
            <Volunteer />
        </>
    );
};

export default BlogPage;