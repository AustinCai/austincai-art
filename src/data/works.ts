import { readFile } from "node:fs/promises";
import { imageMetadata } from "astro/assets/utils";

// The catalogue — the source of truth for everything the site shows. Edit by
// hand. Image paths are relative to public/images/; `full` is the original
// upload (the highest-resolution file on disk), which every print links to.
//
// Slugs become URLs (/<slug>.html) that the old Weebly site also published.
// Renaming one breaks every existing link and bookmark to it, so don't.

export interface Img {
  src: string;
  full?: string;
  alt: string;
  /** the name on the original upload, shown on the placard */
  caption?: string;
  /** anchor on the work page, kept for legacy deep links */
  id?: string;
}

export interface Work {
  slug: string;
  title: string;
  /** the name on the original upload, quoted under the title */
  subtitle?: string;
  medium: string;
  group: "Painting" | "Installation" | "Illustration" | "Doodles" | "Performance";
  images: Img[];
  /** YouTube ids */
  videos?: string[];
  /** HTML, rendered between the prints and the films */
  note?: string;
  /** index-easel image, when it shouldn't be images[0] */
  cover?: string;
}

export const works: Work[] = [
  {
    slug: "plein-air",
    title: "Plein Air",
    medium: "paint on canvas panel, 2026",
    group: "Painting",
    images: [
      {
        src: "painting/surf.jpg",
        alt: "A painting of grey surf under an overcast sky, held up in front of the beach it shows",
      },
      {
        src: "painting/beach.jpg",
        alt: "A painting of a curving beach under a pale blue sky, held up in front of green ice plant",
      },
      {
        src: "painting/garden.jpg",
        alt: "A painting of a garden path with stepping stones and flowering shrubs, held up in front of the garden",
      },
      {
        src: "painting/cypress.jpg",
        alt: "A painting of cypress trees above a hillside, held up in front of the trees it shows",
      },
    ],
  },
  {
    slug: "seated-series",
    title: "Seated Series",
    medium: "chair · toilet · wheelchair, string",
    group: "Installation",
    images: [
      {
        id: "seated-one",
        src: "editor/1481425559_1.png",
        full: "angles_of_character_1.jpg",
        caption: "Seated One — “Angles of Character”",
        alt: "A white chair on a lawn, strung to the ground with dozens of taut white lines",
      },
      {
        id: "seated-two",
        src: "editor/1478043381_1.png",
        full: "porceline_throne_2_final_5mb_yellowed_1.jpg",
        caption: "Seated Two — “Porcelain Throne”",
        alt: "A porcelain toilet strung to the bathroom walls with radiating white lines",
      },
      {
        id: "seated-three",
        src: "editor/1478043343_1.png",
        full: "compassionate_restraint_final_5mb_1.jpg",
        caption: "Seated Three — “Compassionate Restraint”",
        alt: "A wheelchair on grass, strung with taut white lines",
      },
    ],
  },
  {
    slug: "waterbottles",
    title: "Waterbottles",
    subtitle: "Terracotta Waterbottles",
    medium: "bottles, sand",
    group: "Installation",
    images: [
      {
        src: "published/1481425683_1.png",
        full: "teracotta_waterbottles_1.jpg",
        alt: "Hundreds of translucent waterbottle forms standing upright in sand",
      },
    ],
  },
  {
    slug: "levity",
    title: "Levity",
    subtitle: "An Idea Whose Time Has Come",
    medium: "balloons, shelf",
    group: "Installation",
    images: [
      {
        src: "published/1481426516_1.png",
        full: "an_idea_whose_time_has_come_1.jpg",
        alt: "A row of white balloons rising along a shelf",
      },
    ],
  },
  {
    slug: "organic-machinery",
    title: "Organic Machinery",
    medium: "video",
    group: "Installation",
    images: [],
    videos: ["8btbeD1vxks"],
  },
  {
    slug: "toilet-tapestry",
    title: "Toilet Tapestry",
    medium: "site installation",
    group: "Installation",
    images: [
      {
        src: "editor/08-toilet-tapestry.jpeg",
        alt: "A woven tapestry installed across a bathroom",
      },
    ],
  },
  {
    slug: "neon-form",
    title: "Neon Form",
    subtitle: "Illuminated Contours",
    medium: "EL wire, paper",
    group: "Installation",
    images: [
      {
        src: "editor/illuminated-contours_1.jpg",
        full: "illuminated_contours_1.jpg",
        alt: "A garment sculpture wrapped in glowing green EL wire",
      },
      {
        src: "published/14-conflicted-torso-from-the-natural-to-the-artifice.jpeg",
        caption: "“Conflicted Torso — from the natural to the artifice”",
        alt: "The full garment on a black ground, torn paper panels banded with glowing green wire",
      },
    ],
  },
  {
    slug: "as-we-reach",
    title: "As We Reach",
    medium: "mixed media",
    group: "Illustration",
    images: [
      {
        src: "editor/rocket-2-0_1.jpeg",
        full: "rocket_2.0_1.jpg",
        alt: "Mixed-media painting of a space shuttle overgrown with green",
      },
    ],
  },
  {
    slug: "ambivalent",
    title: "Ambivalent",
    medium: "charcoal, pastel",
    group: "Illustration",
    images: [
      {
        src: "bronze-man-final_1.jpg",
        full: "bronze_man_final_1.jpg",
        alt: "Charcoal drawing of a seated man on sage-green paper",
      },
    ],
  },
  {
    slug: "life-and-death",
    title: "Life and Death",
    medium: "charcoal",
    group: "Illustration",
    cover: "burn-to-emerge_1_orig.jpg",
    images: [
      {
        src: "divergent-3-0_2_orig.jpg",
        full: "divergent_3.0_2.jpg",
        caption: "“Divergent 3.0”",
        alt: "Charcoal drawing of a figure splitting into diverging forms",
      },
      {
        src: "burn-to-emerge_1_orig.jpg",
        full: "burn_to_emerge.jpg",
        caption: "“Burn to Emerge”",
        alt: "Charcoal skull with a green sprout breaking through",
      },
    ],
  },
  {
    slug: "figure-drawings",
    title: "Figure Drawings",
    medium: "charcoal",
    group: "Illustration",
    images: [
      {
        src: "reclined-man_1_orig.jpg",
        full: "reclined_man_1.jpg",
        caption: "“Reclined Man”",
        alt: "Charcoal figure drawing of a reclined man",
      },
      {
        src: "figure-drawing-2_1_orig.jpg",
        full: "figure_drawing_3.jpg",
        alt: "Charcoal figure drawing",
      },
      {
        src: "standing-man_1_orig.jpg",
        full: "standing_man_1.jpg",
        caption: "“Standing Man”",
        alt: "Charcoal figure drawing of a standing man",
      },
      {
        src: "img-0234_2_orig.jpg",
        full: "img_235.jpg",
        alt: "Charcoal figure drawing",
      },
    ],
  },
  {
    slug: "doodles",
    title: "Doodles",
    medium: "pen, sketchbook",
    group: "Doodles",
    images: [
      { src: "img-20181229-120108.jpg", full: "img-20181229-120108_orig.jpg", alt: "Sketchbook doodle 1" },
      { src: "img-20180825-171441.jpg", full: "img-20180825-171441_orig.jpg", alt: "Sketchbook doodle 2" },
      { src: "img-20181217-184017-01-edited.jpg", full: "img-20181217-184017-01-edited_orig.jpg", alt: "Sketchbook doodle 3" },
      { src: "img-20180825-171853.jpg", full: "img-20180825-171853_orig.jpg", alt: "Sketchbook doodle 4" },
      { src: "img-20180825-171503.jpg", full: "img-20180825-171503_orig.jpg", alt: "Sketchbook doodle 5" },
      { src: "img-20181228-184501.jpg", full: "img-20181228-184501_orig.jpg", alt: "Sketchbook doodle 6" },
      { src: "img-20180825-171544.jpg", full: "img-20180825-171544_orig.jpg", alt: "Sketchbook doodle 7" },
      { src: "12107930-757848021027664-2825866601171241366-n.jpg", full: "12107930-757848021027664-2825866601171241366-n_orig.jpg", alt: "Sketchbook doodle 8" },
      { src: "img-20180825-172237.jpg", full: "img-20180825-172237_orig.jpg", alt: "Sketchbook doodle 9" },
      { src: "img-20181225-235057.jpg", full: "img-20181225-235057_orig.jpg", alt: "Sketchbook doodle 10" },
      { src: "img-20181225-213418.jpg", full: "img-20181225-213418_orig.jpg", alt: "Sketchbook doodle 11" },
      { src: "img-20180825-171651.jpg", full: "img-20180825-171651_orig.jpg", alt: "Sketchbook doodle 12" },
      { src: "img-20180825-172328.jpg", full: "img-20180825-172328_orig.jpg", alt: "Sketchbook doodle 13" },
      { src: "img-20180825-171731.jpg", full: "img-20180825-171731_orig.jpg", alt: "Sketchbook doodle 14" },
      { src: "img-20180825-171933.jpg", full: "img-20180825-171933_orig.jpg", alt: "Sketchbook doodle 15" },
      { src: "fatigue-2.jpg", full: "fatigue-2_orig.jpg", alt: "Sketchbook doodle 16" },
      { src: "12049618-758846400927826-8319067347778387817-n.jpg", full: "12049618-758846400927826-8319067347778387817-n_orig.jpg", alt: "Sketchbook doodle 17" },
      { src: "img-20180825-171947.jpg", full: "img-20180825-171947_orig.jpg", alt: "Sketchbook doodle 18" },
      { src: "gyrados-2.jpg", full: "gyrados-2_orig.jpg", alt: "Sketchbook doodle 19" },
      { src: "img-20180914-132554.jpg", full: "img-20180914-132554_orig.jpg", alt: "Sketchbook doodle 20" },
      { src: "img-20180825-172124.jpg", full: "img-20180825-172124_orig.jpg", alt: "Sketchbook doodle 21" },
      { src: "img-20181223-174002.jpg", full: "img-20181223-174002_orig.jpg", alt: "Sketchbook doodle 22" },
      { src: "img-20180915-175737.jpg", full: "img-20180915-175737_orig.jpg", alt: "Sketchbook doodle 23" },
      { src: "img-20181224-193251.jpg", full: "img-20181224-193251_orig.jpg", alt: "Sketchbook doodle 24" },
      { src: "img-20180914-132957.jpg", full: "img-20180914-132957_orig.jpg", alt: "Sketchbook doodle 25" },
      { src: "img-20181222-174628.jpg", full: "img-20181222-174628_orig.jpg", alt: "Sketchbook doodle 26" },
      { src: "img-20181230-112754.jpg", full: "img-20181230-112754_orig.jpg", alt: "Sketchbook doodle 27" },
      { src: "img-20180915-180159.jpg", full: "img-20180915-180159_orig.jpg", alt: "Sketchbook doodle 28" },
      { src: "img-20181231-115810.jpg", full: "img-20181231-115810_orig.jpg", alt: "Sketchbook doodle 29" },
      { src: "img-20181220-210128.jpg", full: "img-20181220-210128_orig.jpg", alt: "Sketchbook doodle 30" },
      { src: "img-20180825-172139.jpg", full: "img-20180825-172139_orig.jpg", alt: "Sketchbook doodle 31" },
      { src: "img-20181221-164319.jpg", full: "img-20181221-164319_orig.jpg", alt: "Sketchbook doodle 32" },
      { src: "img-20180915-180026.jpg", full: "img-20180915-180026_orig.jpg", alt: "Sketchbook doodle 33" },
      { src: "img-20180825-172217.jpg", full: "img-20180825-172217_orig.jpg", alt: "Sketchbook doodle 34" },
      { src: "img-20180914-133108.jpg", full: "img-20180914-133108_orig.jpg", alt: "Sketchbook doodle 35" },
      { src: "10897052-760229604122839-1517227297709275464-n.jpg", full: "10897052-760229604122839-1517227297709275464-n_orig.jpg", alt: "Sketchbook doodle 36" },
      { src: "bubbles-2.jpg", full: "bubbles-2_orig.jpg", alt: "Sketchbook doodle 37" },
      { src: "img-20180914-132306.jpg", full: "img-20180914-132306_orig.jpg", alt: "Sketchbook doodle 38" },
      { src: "rick-2.jpg", full: "rick-2_orig.jpg", alt: "Sketchbook doodle 39" },
      { src: "img-20181219-161420.jpg", full: "img-20181219-161420_orig.jpg", alt: "Sketchbook doodle 40" },
    ],
  },
  {
    slug: "performance",
    title: "Taiko",
    medium: "Stanford Taiko",
    group: "Performance",
    images: [],
    note:
      'New words soon. The films below say plenty — more at <a href="http://taiko.stanford.edu">taiko.stanford.edu</a>.',
    videos: ["2AFY4mOntMA", "1ly9Mrm1xlw", "vkAZjAr40PA"],
  },
];

export const num = (i: number) => String(i + 1).padStart(2, "0");
export const imageUrl = (path: string) => `/images/${path}`;

/** where scripts/prepare_images.mjs puts the display copy of an upload: framing
    trimmed, at most 2000px, always JPEG */
export const webPath = (path: string) => `web/${path.replace(/\.\w+$/, ".jpg")}`;
export const displayUrl = (path: string) => imageUrl(webPath(path));

/** the large display copy, for the cover and a work's own page */
export const largeUrl = (image: Img) => displayUrl(image.full ?? image.src);

/** what stands for a work in a list: its cover, else its first film's poster.
    `ratio` is width / height, so a row of covers can share one height. */
export async function coverOf(work: Work) {
  const cover = work.cover ?? work.images[0]?.src;
  if (!cover) {
    return {
      src: `https://i.ytimg.com/vi/${work.videos![0]}/hqdefault.jpg`,
      alt: `Still from ${work.title}`,
      ratio: 16 / 9,
    };
  }
  return { src: displayUrl(cover), alt: work.images[0].alt, ratio: await ratioOf(cover) };
}

/** width / height of an image's display copy */
export async function ratioOf(src: string) {
  const { width, height } = await imageMetadata(await readFile(`public/images/${webPath(src)}`));
  return width / height;
}
