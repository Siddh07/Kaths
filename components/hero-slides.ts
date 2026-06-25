export interface Slide {
    id: number;
    title: string;
    description: string;
    image: string;
}

export const slides: Slide[] = [
    {
        id: 1,
        title: "Ethereal Harmony & Radiant Splendor",
        description:
            "Explore the world's most comprehensive textile texture library, featuring high-quality images, swatches, and inspiration for designers, artists, and makers — discover, create, and innovate.",
        image: "/hero.png",
    },
    {
        id: 2,
        title: "Woven Stories & Natural Textures",
        description:
            "Discover the finest handcrafted fabrics from around the globe — curated for interior designers, fashion houses, and creative studios seeking authentic material.",
        image: "/hero2.png",
    },
    {
        id: 3,
        title: "Timeless Craft & Modern Vision",
        description:
            "Our collection bridges heritage weaving traditions with contemporary design — every swatch a story, every thread a testament to the art of making.",
        image: "/hero3.png",
    },
];
