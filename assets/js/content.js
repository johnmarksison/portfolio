/* Editable copy for the interactive sections. */
window.STAGES = [
  { name: "Brief & research", tag: "Research", what: "I study your product, audience, competitors and the ads already winning in your niche.", steps: ["Review the product and offer", "Study winning ads in your niche", "Define the angle and audience"], get: "Creative direction note" },
  { name: "Script & hooks", tag: "Writing", what: "A script built around one clear problem, with several openings ready to test.", steps: ["Write the core story", "Draft multiple hook openings", "Lock the call to action"], get: "Script + hook variations" },
  { name: "Style lock", tag: "Look", what: "Style, palette and mood are set so every frame belongs to the same ad.", steps: ["Choose the visual style", "Set palette and lighting", "Approve reference frames"], get: "Style frames" },
  { name: "Cast & locations", tag: "Cast", what: "Characters and settings are designed and locked before any motion.", steps: ["Design the characters", "Build location references", "Prepare product references"], get: "Character & location sheets" },
  { name: "Shot plan & prompts", tag: "Plan", what: "Every scene is mapped to a shot, a camera move and a prompt.", steps: ["Break the script into shots", "Plan camera movement", "Write prompts per shot"], get: "Shot list" },
  { name: "Generation", tag: "Make", what: "Images and video are generated, curated and redone until every shot holds up.", steps: ["Generate keyframes", "Animate image to video", "Reject anything that drifts"], get: "Approved shots" },
  { name: "Voice, lip-sync & music", tag: "Sound", what: "Natural voices, accurate lip-sync and music or an original song.", steps: ["Record or generate the voice", "Sync lips to dialogue", "Add music or the jingle"], get: "Audio pass" },
  { name: "Edit & captions", tag: "Edit", what: "Pacing, captions, sound design and color, cut for retention.", steps: ["Cut for pace and retention", "Add captions and sound effects", "Grade the color"], get: "Review cut" },
  { name: "QA & delivery", tag: "Deliver", what: "Final checks on sync, captions and product accuracy, then export for each platform.", steps: ["Check sync, captions and levels", "Check the product shots", "Export per platform"], get: "Launch-ready files" }
];

window.COMPARE = {
  metrics: ["The hook", "The script", "Consistency", "Pacing & CTA"],
  ai: {
    left: "Generic AI video",
    rows: [
      ["A slow pan and a logo. Viewers are gone before the product appears.", "Scrolled past", "The problem lands in the first second, with several openings ready to test.", "Attention from frame one"],
      ["Features read over pretty visuals, with no reason to care.", "Forgotten in seconds", "One problem, one promise, proof, then a clear reason to act now.", "A story that sells"],
      ["Faces, outfits and labels shift from shot to shot.", "Looks fake, loses trust", "Locked characters and settings, plus your real product in every scene.", "Looks real, stays on-brand"],
      ["Drags in the middle and ends on a vague “learn more”.", "Views, no sales", "Tight cuts, captions that carry the story and one direct call to action.", "Viewers who click"]
    ]
  },
  shoot: {
    left: "Traditional shoot",
    rows: [
      ["One take of each opening, fixed on shoot day.", "Locked in", "New hooks in hours, with no reshoot.", "Test more, faster"],
      ["Every change means rebooking talent and crew.", "Slow and costly", "Rewrite and re-render the scene, often the same day.", "Changes without the reshoot"],
      ["New actor, location or style? Start over.", "Back to square one", "Swap settings or styles while the look stays locked.", "Flexible and consistent"],
      ["Weeks of production for a handful of versions.", "Few versions to test", "Days, at a fraction of the cost, with many versions to test.", "More winners, less spend"]
    ]
  }
};

window.TOOLS = [
  ["Kling", "AI video", "Lifelike motion, product handling and camera movement"],
  ["Seedance", "AI video", "Cinematic multi-shot scenes for drama ads"],
  ["WAN", "AI video", "Quick image-to-video tests"],
  ["Runway", "AI video", "Extending shots and refining motion"],
  ["HeyGen", "AI video", "Talking avatars and lip-sync"],
  ["GPT Image", "AI image", "Product setups and keyframe composition"],
  ["Nano Banana", "AI image", "Consistent characters and photoreal detail"],
  ["Seedream", "AI image", "Character and set sheets for animated styles"],
  ["Soul", "AI image", "Believable creator faces for UGC"],
  ["CapCut Pro", "Editing", "Retention edits, captions, sound effects and hook versions"],
  ["Premiere Pro", "Editing", "Long-form edits, sound mixing and final polish"],
  ["Claude", "AI assistants", "Scripts, briefs and production planning"],
  ["ChatGPT", "AI assistants", "Angle research and hook ideas"],
  ["Higgsfield", "Platforms", "Cinematic motion and camera control in one place"],
  ["Sunra.ai", "Platforms", "Image and video generation workspace"],
  ["Kie.ai", "Platforms", "Model access for high-volume generation"],
  ["Figma Weavy", "Platforms", "Node-based visual workflows and storyboards"],
  ["ArgoLink", "Platforms", "AI content production platform"],
  ["Google Drive", "Platforms", "Project files, versions and delivery"]
];

window.FAQ = [
  ["What do you need from me to start?", "Your product, who it's for and what you want the ad to achieve. A script helps but isn't required. A short brief or a reference ad you like is enough. Product photos or packaging help me match the real thing."],
  ["Can you make more than one hook?", "Yes. Every concept can come with several openings on the same body, so you can test them side by side and scale the winner without paying for a whole new ad."],
  ["How do you keep the same person and product in every scene?", "Before any video is generated, I build character sheets, location references and product references. Every clip comes from those, then gets checked for faces, hands, labels and continuity."],
  ["Which styles do you offer?", "All eight in this portfolio: UGC, VSL, drama ads, song ads, Pixar-style 3D, claymation, 2D animation and podcast ads. Mixing styles in one campaign is welcome."],
  ["What formats will I receive?", "Vertical 9:16 MP4s for Meta, TikTok and YouTube Shorts by default, with a version for each hook. Other sizes are available on request."],
  ["How long does a project take?", "It depends on length and style. A short UGC ad moves faster than a multi-scene drama or a long VSL. You'll get a clear timeline with your quote, before any work starts."],
  ["Are revisions included?", "Yes. You review each version and leave notes, and I refine it around your feedback and campaign goals before final delivery."],
  ["How much experience do you have?", "Two years creating AI video and editing ads across all eight styles in this portfolio."],
  ["Do you work with clients outside the Philippines?", "Yes. I work remotely with brands and agencies worldwide, and I'm on GMT+8 with flexible hours for calls."]
];
