// Content of austincai.weebly.com, derived from archive/weebly/ by
// scripts/extract_content.py. This file is the source of truth now — edit it
// directly; re-running the script overwrites it.
//
// Image paths are relative to public/images/. Every original the Weebly site
// exposed is on disk (see public/manifest.json); `full` is the higher-resolution
// upload that the thumbnail linked to.

export type Block =
  | { type: "title"; text: string }
  | { type: "text"; html: string }
  | { type: "button"; href: string; label: string }
  | { type: "socials"; links: { href: string; label: string }[] }
  | { type: "image"; src: string; full?: string; alt?: string }
  | { type: "youtube"; id: string }
  | { type: "gallery"; images: { src: string; full?: string }[] };

export interface Section {
  background?: string;
  backgroundPosition?: string;
  blocks: Block[];
}

export interface Page {
  /** "" for the home page; otherwise the Weebly slug, e.g. "seated-one". */
  slug: string;
  title: string;
  background?: string;
  backgroundPosition?: string;
  banner?: { background: string; title: string };
  sections: Section[];
}

export interface NavItem {
  label: string;
  href: string;
  children?: NavItem[];
}

export const siteTitle = "Austin's Art";

export const nav: NavItem[] = [
  {
    "label": "Home",
    "href": "/"
  },
  {
    "label": "Installation",
    "href": "/installation.html",
    "children": [
      {
        "label": "Seated Series",
        "href": "/seated-series.html",
        "children": [
          {
            "label": "Seated One",
            "href": "/seated-one.html"
          },
          {
            "label": "Seated Two",
            "href": "/seated-two.html"
          },
          {
            "label": "Seated Three",
            "href": "/seated-three.html"
          }
        ]
      },
      {
        "label": "Waterbottles",
        "href": "/waterbottles.html"
      },
      {
        "label": "Levity",
        "href": "/levity.html"
      },
      {
        "label": "Organic Machinery",
        "href": "/organic-machinery.html"
      },
      {
        "label": "Toilet Tapestry",
        "href": "/toilet-tapestry.html"
      },
      {
        "label": "Neon Form",
        "href": "/neon-form.html"
      }
    ]
  },
  {
    "label": "Illustration",
    "href": "/illustration.html",
    "children": [
      {
        "label": "As We Reach",
        "href": "/as-we-reach.html"
      },
      {
        "label": "Ambivalent",
        "href": "/ambivalent.html"
      },
      {
        "label": "Life and Death",
        "href": "/life-and-death.html"
      },
      {
        "label": "Figure Drawings",
        "href": "/figure-drawings.html"
      }
    ]
  },
  {
    "label": "Doodles",
    "href": "/doodles.html"
  },
  {
    "label": "Performance",
    "href": "/performance.html"
  },
  {
    "label": "About",
    "href": "/about.html"
  }
];

export const pages: Page[] = [
  {
    "slug": "",
    "title": "Home",
    "background": "background-images/1971991878.jpg",
    "backgroundPosition": "50% 50%",
    "sections": [
      {
        "background": "background-images/553148164.jpg",
        "backgroundPosition": "8.33% 64.18%",
        "blocks": [
          {
            "type": "title",
            "text": "Installation"
          },
          {
            "type": "button",
            "href": "/installation.html",
            "label": "View"
          }
        ]
      },
      {
        "background": "background-images/962089226.jpg",
        "backgroundPosition": "86.71% 35.58%",
        "blocks": [
          {
            "type": "title",
            "text": "Illustration"
          },
          {
            "type": "button",
            "href": "/illustration.html",
            "label": "View"
          }
        ]
      },
      {
        "background": "background-images/630463233.jpg",
        "backgroundPosition": "0.00% 64.06%",
        "blocks": [
          {
            "type": "title",
            "text": "Performance"
          },
          {
            "type": "button",
            "href": "/performance.html",
            "label": "View"
          }
        ]
      }
    ]
  },
  {
    "slug": "installation",
    "title": "Installation",
    "background": "background-images/1177299642.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "title",
            "text": "Installation"
          },
          {
            "type": "button",
            "href": "/seated-series.html",
            "label": "Seated Series"
          },
          {
            "type": "button",
            "href": "/waterbottles.html",
            "label": "Waterbottles"
          },
          {
            "type": "button",
            "href": "/levity.html",
            "label": "Levity"
          },
          {
            "type": "button",
            "href": "/organic-machinery.html",
            "label": "Organic Machine"
          },
          {
            "type": "button",
            "href": "/toilet-tapestry.html",
            "label": "Toilet Tapestry"
          },
          {
            "type": "button",
            "href": "/neon-form.html",
            "label": "Neon Form"
          },
          {
            "type": "image",
            "src": "published/14-conflicted-torso-from-the-natural-to-the-artifice.jpeg",
            "alt": "Picture"
          }
        ]
      }
    ]
  },
  {
    "slug": "seated-series",
    "title": "Seated Series",
    "background": "background-images/23310715.jpg",
    "backgroundPosition": "0.00% 100.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "title",
            "text": "Seated Series"
          },
          {
            "type": "button",
            "href": "/seated-one.html",
            "label": "One"
          },
          {
            "type": "button",
            "href": "/seated-two.html",
            "label": "Two"
          },
          {
            "type": "button",
            "href": "/seated-three.html",
            "label": "Three"
          },
          {
            "type": "button",
            "href": "/waterbottles.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "seated-one",
    "title": "Seated One",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "editor/1481425559_1.png",
            "full": "angles_of_character_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/seated-two.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "seated-two",
    "title": "Seated Two",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "editor/1478043381_1.png",
            "full": "porceline_throne_2_final_5mb_yellowed_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/seated-three.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "seated-three",
    "title": "Seated Three",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "editor/1478043343_1.png",
            "full": "compassionate_restraint_final_5mb_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/waterbottles.html",
            "label": "NExt"
          }
        ]
      }
    ]
  },
  {
    "slug": "waterbottles",
    "title": "Waterbottles",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "published/1481425683_1.png",
            "full": "teracotta_waterbottles_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/levity.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "levity",
    "title": "Levity",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "published/1481426516_1.png",
            "full": "an_idea_whose_time_has_come_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/organic-machinery.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "organic-machinery",
    "title": "Organic Machinery",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "youtube",
            "id": "8btbeD1vxks"
          },
          {
            "type": "button",
            "href": "/toilet-tapestry.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "toilet-tapestry",
    "title": "Toilet Tapestry",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "editor/08-toilet-tapestry.jpeg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/neon-form.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "neon-form",
    "title": "Neon Form",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "editor/illuminated-contours_1.jpg",
            "full": "illuminated_contours_1.jpg",
            "alt": "Picture"
          }
        ]
      }
    ]
  },
  {
    "slug": "illustration",
    "title": "Illustration",
    "background": "background-images/240719816.jpg",
    "backgroundPosition": "44.07% 12.55%",
    "sections": [
      {
        "blocks": [
          {
            "type": "title",
            "text": "Illustration"
          },
          {
            "type": "button",
            "href": "/doodles.html",
            "label": "Doodlz"
          },
          {
            "type": "button",
            "href": "/as-we-reach.html",
            "label": "As We Reach"
          },
          {
            "type": "button",
            "href": "/ambivalent.html",
            "label": "Ambivalent"
          },
          {
            "type": "button",
            "href": "/life-and-death.html",
            "label": "Miscellaneous"
          },
          {
            "type": "button",
            "href": "/figure-drawings.html",
            "label": "Figure Drawings"
          }
        ]
      }
    ]
  },
  {
    "slug": "as-we-reach",
    "title": "As We Reach",
    "background": "background-images/330476909.jpg",
    "backgroundPosition": "50% 50%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "editor/rocket-2-0_1.jpeg",
            "full": "rocket_2.0_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/ambivalent.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "ambivalent",
    "title": "Ambivalent",
    "background": "background-images/1804594535.jpg",
    "backgroundPosition": "50% 50%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "bronze-man-final_1.jpg",
            "full": "bronze_man_final_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/life-and-death.html",
            "label": "NExt"
          }
        ]
      }
    ]
  },
  {
    "slug": "life-and-death",
    "title": "Life and Death",
    "background": "background-images/557694717.jpg",
    "backgroundPosition": "50% 50%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "divergent-3-0_2_orig.jpg",
            "full": "divergent_3.0_2.jpg",
            "alt": "Picture"
          },
          {
            "type": "image",
            "src": "burn-to-emerge_1_orig.jpg",
            "full": "burn_to_emerge.jpg",
            "alt": "Picture"
          },
          {
            "type": "button",
            "href": "/figure-drawings.html",
            "label": "Next"
          }
        ]
      }
    ]
  },
  {
    "slug": "figure-drawings",
    "title": "Figure Drawings",
    "background": "background-images/755453939.jpg",
    "backgroundPosition": "50% 50%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "reclined-man_1_orig.jpg",
            "full": "reclined_man_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "image",
            "src": "figure-drawing-2_1_orig.jpg",
            "full": "figure_drawing_3.jpg",
            "alt": "Picture"
          },
          {
            "type": "image",
            "src": "standing-man_1_orig.jpg",
            "full": "standing_man_1.jpg",
            "alt": "Picture"
          },
          {
            "type": "image",
            "src": "img-0234_2_orig.jpg",
            "full": "img_235.jpg",
            "alt": "Picture"
          }
        ]
      }
    ]
  },
  {
    "slug": "doodles",
    "title": "Doodles",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "banner": {
      "background": "background-images/1925466721.jpg",
      "title": "Doodles"
    },
    "sections": [
      {
        "blocks": [
          {
            "type": "gallery",
            "images": [
              {
                "src": "img-20181229-120108.jpg",
                "full": "img-20181229-120108_orig.jpg"
              },
              {
                "src": "img-20180825-171441.jpg",
                "full": "img-20180825-171441_orig.jpg"
              },
              {
                "src": "img-20181217-184017-01-edited.jpg",
                "full": "img-20181217-184017-01-edited_orig.jpg"
              },
              {
                "src": "img-20180825-171853.jpg",
                "full": "img-20180825-171853_orig.jpg"
              },
              {
                "src": "img-20180825-171503.jpg",
                "full": "img-20180825-171503_orig.jpg"
              },
              {
                "src": "img-20181228-184501.jpg",
                "full": "img-20181228-184501_orig.jpg"
              },
              {
                "src": "img-20180825-171544.jpg",
                "full": "img-20180825-171544_orig.jpg"
              },
              {
                "src": "12107930-757848021027664-2825866601171241366-n.jpg",
                "full": "12107930-757848021027664-2825866601171241366-n_orig.jpg"
              },
              {
                "src": "img-20180825-172237.jpg",
                "full": "img-20180825-172237_orig.jpg"
              },
              {
                "src": "img-20181225-235057.jpg",
                "full": "img-20181225-235057_orig.jpg"
              },
              {
                "src": "img-20181225-213418.jpg",
                "full": "img-20181225-213418_orig.jpg"
              },
              {
                "src": "img-20180825-171651.jpg",
                "full": "img-20180825-171651_orig.jpg"
              },
              {
                "src": "img-20180825-172328.jpg",
                "full": "img-20180825-172328_orig.jpg"
              },
              {
                "src": "img-20180825-171731.jpg",
                "full": "img-20180825-171731_orig.jpg"
              },
              {
                "src": "img-20180825-171933.jpg",
                "full": "img-20180825-171933_orig.jpg"
              },
              {
                "src": "fatigue-2.jpg",
                "full": "fatigue-2_orig.jpg"
              },
              {
                "src": "12049618-758846400927826-8319067347778387817-n.jpg",
                "full": "12049618-758846400927826-8319067347778387817-n_orig.jpg"
              },
              {
                "src": "img-20180825-171947.jpg",
                "full": "img-20180825-171947_orig.jpg"
              },
              {
                "src": "gyrados-2.jpg",
                "full": "gyrados-2_orig.jpg"
              },
              {
                "src": "img-20180914-132554.jpg",
                "full": "img-20180914-132554_orig.jpg"
              },
              {
                "src": "img-20180825-172124.jpg",
                "full": "img-20180825-172124_orig.jpg"
              },
              {
                "src": "img-20181223-174002.jpg",
                "full": "img-20181223-174002_orig.jpg"
              },
              {
                "src": "img-20180915-175737.jpg",
                "full": "img-20180915-175737_orig.jpg"
              },
              {
                "src": "img-20181224-193251.jpg",
                "full": "img-20181224-193251_orig.jpg"
              },
              {
                "src": "img-20180914-132957.jpg",
                "full": "img-20180914-132957_orig.jpg"
              },
              {
                "src": "img-20181222-174628.jpg",
                "full": "img-20181222-174628_orig.jpg"
              },
              {
                "src": "img-20181230-112754.jpg",
                "full": "img-20181230-112754_orig.jpg"
              },
              {
                "src": "img-20180915-180159.jpg",
                "full": "img-20180915-180159_orig.jpg"
              },
              {
                "src": "img-20181231-115810.jpg",
                "full": "img-20181231-115810_orig.jpg"
              },
              {
                "src": "img-20181220-210128.jpg",
                "full": "img-20181220-210128_orig.jpg"
              },
              {
                "src": "img-20180825-172139.jpg",
                "full": "img-20180825-172139_orig.jpg"
              },
              {
                "src": "img-20181221-164319.jpg",
                "full": "img-20181221-164319_orig.jpg"
              },
              {
                "src": "img-20180915-180026.jpg",
                "full": "img-20180915-180026_orig.jpg"
              },
              {
                "src": "img-20180825-172217.jpg",
                "full": "img-20180825-172217_orig.jpg"
              },
              {
                "src": "img-20180914-133108.jpg",
                "full": "img-20180914-133108_orig.jpg"
              },
              {
                "src": "10897052-760229604122839-1517227297709275464-n.jpg",
                "full": "10897052-760229604122839-1517227297709275464-n_orig.jpg"
              },
              {
                "src": "bubbles-2.jpg",
                "full": "bubbles-2_orig.jpg"
              },
              {
                "src": "img-20180914-132306.jpg",
                "full": "img-20180914-132306_orig.jpg"
              },
              {
                "src": "rick-2.jpg",
                "full": "rick-2_orig.jpg"
              },
              {
                "src": "img-20181219-161420.jpg",
                "full": "img-20181219-161420_orig.jpg"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "performance",
    "title": "Performance",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "banner": {
      "background": "background-images/761948886.jpg",
      "title": "Taiko"
    },
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "austin_orig.jpg",
            "alt": "Picture"
          },
          {
            "type": "text",
            "html": "Look for this one. That's me. Feel free to admire my friends, too. They're pretty cool.\u00a0<br><br>Can't get enough? Me neither. Check out our website at\u00a0<a href=\"http://taiko.stanford.edu\">taiko.stanford.edu</a>. Feel free to follow us on Facebook at\u00a0<a href=\"https://www.facebook.com/StanfordTaiko/\">www.facebook.com/StanfordTaiko/</a>."
          },
          {
            "type": "youtube",
            "id": "2AFY4mOntMA"
          },
          {
            "type": "youtube",
            "id": "1ly9Mrm1xlw"
          },
          {
            "type": "youtube",
            "id": "vkAZjAr40PA"
          }
        ]
      }
    ]
  },
  {
    "slug": "about",
    "title": "About",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "image",
            "src": "published/37779604-1473682322777560-4006646841499189248-o.jpg",
            "alt": "Picture"
          },
          {
            "type": "title",
            "text": "Hi, I'm Austin"
          },
          {
            "type": "text",
            "html": "School can be stressful. Working can be a lot. But when I'm feeling the weight of the world, I turn to art, and I'm happy once more. So here's to everything artsy in my life.<br><br>PS. Some other (less photogenic, unfortunately) things that I like: history, gymnastics, gymming, backpacking, running, biking, and driving around aimlessly (so any form of transportation, really). I'm going to be pilot someday, too. You just wait."
          },
          {
            "type": "text",
            "html": "Can't get enough? I'm flattered. Please flatter me more by checking me out on social media."
          },
          {
            "type": "socials",
            "links": [
              {
                "href": "https://www.facebook.com/austin.cai.7",
                "label": "Facebook"
              },
              {
                "href": "https://www.instagram.com/austins.cai/",
                "label": "Instagram"
              },
              {
                "href": "/no.html",
                "label": "Linkedin"
              }
            ]
          }
        ]
      }
    ]
  },
  {
    "slug": "no",
    "title": "No",
    "background": "background-images/1304493009.jpg",
    "backgroundPosition": "0.00% 0.00%",
    "sections": [
      {
        "blocks": [
          {
            "type": "title",
            "text": "Wow, you liked me enough to check try and find me on LinkedIn? I'm flattered, but I like my art pure. Untainted by career considerations. Ew. But if you insist, I mean you can just search for Austin Cai. You didn't hear it from me."
          }
        ]
      }
    ]
  }
];
