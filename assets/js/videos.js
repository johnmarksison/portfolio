/* Portfolio video catalogue. Order = display order. Edit tags here.
   Video files are resolved by VIDEO_CONFIG (see main.js). */
window.VIDEO_CONFIG = {
  // Videos are streamed from Cloudflare R2 as adaptive HLS: BASE/<id>/index.m3u8
  // Leave base empty to show posters only.
  mode: "hls",
  base: "https://pub-1fa4d79b55df40eaacdbd6ada4c39f06.r2.dev"
};
window.CATEGORIES = [
 {
  "key": "ugc",
  "name": "UGC",
  "head": "Real-feeling creators.",
  "accent": "Real results.",
  "desc": "Selfie-style testimonials with natural delivery, product-in-hand moments and captions that keep thumbs still.",
  "videos": [
   {
    "id": "ugc-01",
    "tags": "Doctor · Testimonial · Captions",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-x1",
    "tags": "Comment reply · Skincare · Demo",
    "w": 1080,
    "h": 1920,
    "src": "media/ugc-x1/index.m3u8"
   },
   {
    "id": "ugc-x2",
    "tags": "Testimonial · Haircare · Ingredients",
    "w": 1080,
    "h": 1920,
    "src": "media/ugc-x2/index.m3u8"
   },
   {
    "id": "ugc-02",
    "tags": "Poolside · Lifestyle · Supplement",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-x3",
    "tags": "Testimonial · Skincare · Results",
    "w": 1080,
    "h": 1920,
    "src": "media/ugc-x3/index.m3u8"
   },
   {
    "id": "ugc-03",
    "tags": "In-car · Skincare · Demo",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-04",
    "tags": "Testimonial · Data overlays · Wellness",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-05",
    "tags": "Mom vlog · B-roll · Offer",
    "w": 720,
    "h": 1280
   },
   {
    "id": "ugc-06",
    "tags": "Skincare · Before-after · Routine",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-07",
    "tags": "Try-on · Fashion · Hook",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-08",
    "tags": "Duet · Expert · Explainer",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-09",
    "tags": "Fitness · Supplement · Hook",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-10",
    "tags": "Transformation · B-roll · Offer",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-11",
    "tags": "Pet care · Product · Urgency",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "ugc-12",
    "tags": "Mature · Testimonial · Wellness",
    "w": 1080,
    "h": 1936
   },
   {
    "id": "ugc-13",
    "tags": "Skincare · Routine · Testimonial",
    "w": 1080,
    "h": 1920
   }
  ]
 },
 {
  "key": "vsl",
  "name": "VSL",
  "head": "Long-form persuasion,",
  "accent": "held to the last second.",
  "desc": "Expert-led sales letters that layer story, proof and medical-grade visuals into one steady build to the offer.",
  "videos": [
   {
    "id": "vsl-01",
    "tags": "Doctor-led · Science · Offer",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "vsl-x1",
    "tags": "Doctor-led · Circulation · Supplement",
    "w": 1080,
    "h": 1930,
    "src": "media/vsl-x1/index.m3u8"
   },
   {
    "id": "vsl-02",
    "tags": "Story · Archival · B-roll",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "vsl-x2",
    "tags": "Doctor · Men's health · B-roll",
    "w": 1080,
    "h": 1920,
    "src": "media/vsl-x2/index.m3u8"
   },
   {
    "id": "vsl-03",
    "tags": "Journey · Proof · Results",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "vsl-04",
    "tags": "3D anatomy · Science · Fitness",
    "w": 1080,
    "h": 1934
   },
   {
    "id": "vsl-05",
    "tags": "Doctor · In-car · Explainer",
    "w": 1080,
    "h": 1930
   },
   {
    "id": "vsl-06",
    "tags": "Specialist · Herbal · Story",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "vsl-07",
    "tags": "Doctor · Testimonials · 3D medical",
    "w": 1080,
    "h": 1350
   },
   {
    "id": "vsl-08",
    "tags": "Recovery · Story · Animation",
    "w": 1080,
    "h": 1440
   }
  ]
 },
 {
  "key": "drama",
  "name": "Drama Ads",
  "head": "A short film",
  "accent": "with a sales pitch inside.",
  "desc": "Cinematic scenes, real tension and a twist that lands on the product.",
  "videos": [
   {
    "id": "drama-01",
    "tags": "Elevator · Comedy · Twist",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "drama-02",
    "tags": "Family · Emotional · Cinematic",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "drama-03",
    "tags": "Multigenerational · Medical · Drama",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "drama-04",
    "tags": "Airport · Tension · Reveal",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "drama-05",
    "tags": "Talking babies · Diner · Comedy",
    "w": 1080,
    "h": 1920
   }
  ]
 },
 {
  "key": "song",
  "name": "Song Ads",
  "head": "Jingles that stick,",
  "accent": "and sell.",
  "desc": "Original songs set to animation, turning benefits into lyrics people replay.",
  "videos": [
   {
    "id": "song-01",
    "tags": "3D · Anatomy · Jingle",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "song-02",
    "tags": "3D · Transformation · Jingle",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "song-03",
    "tags": "Sketch · Comic · Jingle",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "song-04",
    "tags": "3D · Family · Song",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "song-05",
    "tags": "Mascot · Rock · Jingle",
    "w": 720,
    "h": 1280
   },
   {
    "id": "song-06",
    "tags": "3D · Story · Song",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "song-07",
    "tags": "Mascot · Kids · Jingle",
    "w": 1080,
    "h": 1920
   }
  ]
 },
 {
  "key": "pixar",
  "name": "Pixar 3D",
  "head": "Big-screen charm,",
  "accent": "built for the feed.",
  "desc": "Expressive 3D characters and talking products that turn a pitch into a story.",
  "videos": [
   {
    "id": "pixar-01",
    "tags": "Talking product · Office · Comedy",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "pixar-02",
    "tags": "Couple · Comedy · Twist",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "pixar-03",
    "tags": "Fitness · Character · Energy",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "pixar-04",
    "tags": "Skincare · 3D science · Routine",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "pixar-05",
    "tags": "Retail · Dialogue · Offer",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "pixar-06",
    "tags": "Fitness · Routine · Product",
    "w": 1080,
    "h": 1920
   }
  ]
 },
 {
  "key": "clay",
  "name": "Claymation",
  "head": "Handmade look,",
  "accent": "zero studio time.",
  "desc": "Stop-motion texture, clay characters and tactile worlds that stand out in any feed.",
  "videos": [
   {
    "id": "clay-01",
    "tags": "Talking products · Debate · Comedy",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "clay-02",
    "tags": "Marionette · Family · Story",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "clay-03",
    "tags": "Gym · Character · Product",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "clay-04",
    "tags": "Clay anatomy · Medical · Story",
    "w": 1080,
    "h": 1934
   }
  ]
 },
 {
  "key": "2d",
  "name": "2D Animation",
  "head": "Simple lines,",
  "accent": "clear message.",
  "desc": "Storybook, whiteboard and editorial styles that explain fast and stay friendly.",
  "videos": [
   {
    "id": "2d-01",
    "tags": "Storybook · Dialogue · Story",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "2d-02",
    "tags": "Mascot · Chalkboard · Explainer",
    "w": 1080,
    "h": 1932
   },
   {
    "id": "2d-03",
    "tags": "Whiteboard · Kids · Nutrition",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "2d-04",
    "tags": "Editorial · History · Narrative",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "2d-05",
    "tags": "Character · Medical · Explainer",
    "w": 720,
    "h": 1294
   },
   {
    "id": "2d-06",
    "tags": "Cartoon · Live-action · Hybrid",
    "w": 720,
    "h": 1280
   }
  ]
 },
 {
  "key": "podcast",
  "name": "Podcast",
  "head": "The trust of a",
  "accent": "sit-down interview.",
  "desc": "Studio-style conversations with experts and hosts, cut with B-roll that backs up every point.",
  "videos": [
   {
    "id": "podcast-01",
    "tags": "Host · Cutaways · Product",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "podcast-02",
    "tags": "Interview · Two-shot · B-roll",
    "w": 1080,
    "h": 1920
   },
   {
    "id": "podcast-03",
    "tags": "Expert · Studio · Explainer",
    "w": 1080,
    "h": 1920
   }
  ]
 }
];
