// ============================================================================
//  KAELITH — SITE & ARCHIVE CONFIGURATION
//  Single source of truth for copy, portfolio works, gallery archive,
//  pricing, contact links, and EmailJS configuration.
// ============================================================================

window.KAELITH = {
  brand: "Kaelith",
  tagline: "Visuals in Motion",
  location: "Kullu, Himachal",
  siteUrl: "https://kaelith-co.github.io/kaelith.co/",

  contact: {
    email: "kaelith456@gmail.com",
    phoneDisplay: "+91 86278 29711",
    whatsappUrl: "https://wa.me/918627829711",
    instagramHandle: "@kaelith_co",
    instagramUrl: "https://instagram.com/kaelith_co",
    responseTime: "Within 24 hours",
    bookingNote: "Advance booking recommended",
  },

  emailjs: {
    publicKey: "o-Jsr0SowFEZ5BKe5",
    serviceId: "service_t93s9o9",
    templateId: "template_al2llai",
  },

  // ── 12 Original Portfolio Frames (with verified alt texts & captions) ───
  portfolio: [
    {
      id: "work-1",
      src: "assets/images/image1.webp",
      caption: "Some stories don't speak. They move.",
      alt: "Deep teal rippling river water surface texture",
      category: "Nature",
      categories: ["nature", "details"],
    },
    {
      id: "work-2",
      src: "assets/images/image2.webp",
      caption: "Silence has a texture.",
      alt: "Rain droplets clinging to window glass reflecting warm dusk lights",
      category: "Details",
      categories: ["details"],
    },
    {
      id: "work-3",
      src: "assets/images/image3.webp",
      caption: "Blurred, but never lost.",
      alt: "Architectural staircase lit from above with glowing slatted fluorescent lights",
      category: "Architecture",
      categories: ["architecture"],
    },
    {
      id: "work-4",
      src: "assets/images/image4.webp",
      caption: "Faces carry untold timelines.",
      alt: "Young woman in traditional Himachali shawl backlit by golden hour sun over mountains",
      category: "Portrait",
      categories: ["portrait"],
      portrait: true,
    },
    {
      id: "work-5",
      src: "assets/images/image5.webp",
      caption: "Every frame remembers.",
      alt: "Front close-up of a white adventure motorcycle headlight with HP 66 Kullu plate",
      category: "Details",
      categories: ["details"],
    },
    {
      id: "work-6",
      src: "assets/images/image6.webp",
      caption: "Nature doesn't rush.",
      alt: "Single crimson red flower framed by green foliage in soft natural light",
      category: "Nature",
      categories: ["nature", "details"],
    },
    {
      id: "work-8",
      src: "assets/images/image8.webp",
      caption: "Light bends. So do moments.",
      alt: "Multi-story modern building atrium with a cool teal-lit glass elevator shaft",
      category: "Architecture",
      categories: ["architecture"],
    },
    {
      id: "work-9",
      src: "assets/images/image9.webp",
      caption: "Between light and silence.",
      alt: "Billowing white cumulus clouds drifting across a deep blue sky framed by treetops",
      category: "Nature",
      categories: ["nature"],
    },
    {
      id: "work-10",
      src: "assets/images/image10.webp",
      caption: "Some heights feel empty.",
      alt: "Misty Himalayan mountain ridges at dusk with a lone paraglider gliding across the sky",
      category: "Nature",
      categories: ["nature"],
    },
    {
      id: "work-7",
      src: "assets/images/image7.webp",
      caption: "Stillness hides motion.",
      alt: "Tibetan-style Buddhist monastery illuminated by warm golden sunset flare",
      category: "Architecture",
      categories: ["architecture"],
      wide: true,
    },
    {
      id: "work-11",
      src: "assets/images/image11.webp",
      caption: "Focus isn't always sharp.",
      alt: "Solitary bird perched on bare tree branches against misty blue mountain silhouettes",
      category: "Animal",
      categories: ["animal", "nature"],
    },
    {
      id: "work-12",
      src: "assets/images/image12.webp",
      caption: "Stillness can be loud.",
      alt: "Monochrome black-and-white mountain river flowing past dark rocks with birds soaring above peaks",
      category: "Nature",
      categories: ["nature"],
      aboutFeature: true,
    },
  ],

  // ── Gallery Categories (clean lowercase IDs — fixes old mismatch bug) ────
  galleryCategories: [
    { id: "all", label: "All" },
    { id: "new", label: "New Series" },
    { id: "nature", label: "Nature" },
    { id: "animal", label: "Animal" },
    { id: "portrait", label: "Portrait" },
    { id: "architecture", label: "Architecture" },
    { id: "details", label: "Details" },
  ],

  // ── Lead Uncaptioned Study from Uploaded Files (DSC_0112_(1)) ────────────
  featuredStudy: {
    id: "study-boat-clean",
    src: "assets/gallery/moored-boat-stillness.webp",
    caption: "Quiet moored boat at dusk (uncaptioned master plate).",
    alt: "Moored canopy boat resting beside a rope pier on calm pale water under warm rim light",
    label: "New Series · Lead Plate",
    categories: ["new", "nature"],
  },

  // ── 7 New Poetic 4:5 Frames Added to Gallery Archive ─────────────────────
  newGallerySeries: [
    {
      id: "new-boat",
      src: "assets/gallery/moored-boat-slow-time.webp",
      caption: "I wish time would slow down here.",
      alt: "Moored canopy boat beside a wooden dock on still misty water with soft sunset rim light",
      category: "Nature",
      categories: ["new", "nature"],
      isNew: true,
    },
    {
      id: "new-ripple",
      src: "assets/gallery/water-ripple-silence.webp",
      caption: "Somewhere between silence and stillness.",
      alt: "Single water droplet rising from concentric ripples across calm dusk-toned water",
      category: "Nature",
      categories: ["new", "nature"],
      isNew: true,
    },
    {
      id: "new-cat",
      src: "assets/gallery/sleeping-cat-quietly.webp",
      caption: "Some things simply exist, quietly.",
      alt: "Black-and-white cat resting peacefully behind sunlit green botanical stems",
      category: "Animal",
      categories: ["new", "animal"],
      isNew: true,
    },
    {
      id: "new-kitten",
      src: "assets/gallery/kitten-world-anew.webp",
      caption: "And in seeing the world anew.",
      alt: "Close-up portrait of a tabby-and-white kitten with golden-green eyes in warm directional light",
      category: "Animal",
      categories: ["new", "animal"],
      isNew: true,
    },
    {
      id: "new-heron",
      src: "assets/gallery/pond-heron-steps.webp",
      caption: "Perhaps this is all we really need.",
      alt: "Pond heron standing on warm stone steps overlooking shimmering emerald-green ripples",
      category: "Animal",
      categories: ["new", "animal"],
      isNew: true,
    },
    {
      id: "new-egret",
      src: "assets/gallery/egret-rusted-jetty.webp",
      caption: "A little world of its own.",
      alt: "Lone white egret perched at the corner of a weathered rust-orange iron jetty over deep teal water",
      category: "Animal",
      categories: ["new", "animal"],
      isNew: true,
    },
    {
      id: "new-squirrel",
      src: "assets/gallery/palm-squirrel-rock.webp",
      caption: "Life carries on in the smallest corners.",
      alt: "Indian palm squirrel moving along a shadowed ledge inside textured terracotta-red rock",
      category: "Animal",
      categories: ["new", "animal"],
      isNew: true,
    },
  ],

  // ── Journal Categories & Stories ("Behind the Shot" Editorial Blog) ──────
  // To add a new story: append an object to `journalPosts` below.
  // Supported block types in `content`:
  //   { type: "p", text: "..." }
  //   { type: "h2", text: "..." }
  //   { type: "quote", text: "..." }
  //   { type: "image", src: "...", alt: "...", caption: "..." }
  //   { type: "note", title: "...", text: "..." }
  journalCategories: [
    { id: "all", label: "All Stories" },
    { id: "behind-the-shot", label: "Behind the Shot" },
    { id: "color-and-light", label: "Color & Light" },
    { id: "composition", label: "Composition" },
    { id: "visual-notes", label: "Visual Notes" },
  ],

  journalPosts: [
    {
      slug: "beauty-in-being-small",
      title: "There Is Beauty in Being Small: The Quiet Lives We Walk Past",
      subtitle: "We spend most days chasing grand views and loud moments, while entire worlds unfold at our feet — unbothered, unhurried, and quietly extraordinary.",
      category: "visual-notes",
      categoryLabel: "Visual Notes",
      date: "2026-12-25",
      dateDisplay: "December 25, 2026",
      readTime: "4 min read",
      featured: true,
      cover: "assets/gallery/kitten-beauty-small.webp",
      coverAlt: "Close-up of a tabby-and-white kitten crouching in warm side light with a soft sun flare across its golden-green eyes",
      frameNotes: {
        series: "Small Lives Study",
        mood: "Warm side light, quiet curiosity & stillness",
        focus: "Eye-level perspective & overlooked moments",
      },
      content: [
        {
          type: "p",
          text: "Most of us move through the world looking straight ahead — at destinations, screens, skylines, and whatever feels big enough to deserve a pause. Because of that, we step right past dozens of small, complete lives happening in the corners of every afternoon.",
        },
        {
          type: "p",
          text: "A stray kitten tucked between a stone wall and a ribbon of sunlight. A squirrel crossing terracotta rock like it owns the mountain. A monkey studying a single blade of grass as though nothing else in the valley exists. None of them are performing for us. That is exactly what makes them honest.",
        },
        {
          type: "h2",
          text: "Get down to their eye level",
        },
        {
          type: "p",
          text: "From standing height, small creatures look distant — easy to dismiss as background detail. The moment you kneel down and place your lens at their height, the hierarchy flips. A dusty patch of ground becomes a landscape. Tiny paws pressing into earth look deliberate and strong. A fleeting glance carries the weight of a portrait.",
        },
        {
          type: "image",
          src: "assets/gallery/monkey-little-things.webp",
          alt: "Monkey sitting in golden grass in front of blurred pink oleander flowers, reaching down gently toward a blade of grass",
          caption: "Occupied with important little things — unbothered by the rush around it.",
        },
        {
          type: "quote",
          text: "Nothing is actually ordinary once you stay still long enough to watch it closely.",
        },
        {
          type: "h2",
          text: "Life keeps moving in the smallest corners",
        },
        {
          type: "p",
          text: "When you slow down for small lives, you notice how gently they inhabit the world. They don't wait for ideal weather or a dramatic backdrop. They exist right in the spaces we overlook — ledges, hedges, warm stones, and shadows beneath staircases.",
        },
        {
          type: "image",
          src: "assets/gallery/palm-squirrel-rock.webp",
          alt: "Indian palm squirrel moving along a shadowed ledge inside textured terracotta-red rock",
          caption: "Life carries on in the smallest corners.",
        },
        {
          type: "p",
          text: "Photographing them isn't about rare wildlife or expensive gear. It is simply a practice in attention: keeping your footsteps quiet, respecting their distance, and allowing a moment to belong to them before you press the shutter.",
        },
        {
          type: "image",
          src: "assets/gallery/sleeping-cat-quietly.webp",
          alt: "Black-and-white cat resting peacefully behind sunlit green botanical stems",
          caption: "Some things simply exist, quietly — asking for nothing except a little room to rest.",
        },
        {
          type: "h2",
          text: "A reminder to slow down",
        },
        {
          type: "p",
          text: "Every time I look back at these frames, I feel less rushed. They remind me that beauty doesn't always announce itself from a mountaintop. Sometimes it sits on the edge of a dark rock against a wide sky, completely at peace with being small.",
        },
        {
          type: "image",
          src: "assets/gallery/monkey-edge-of-things.webp",
          alt: "Silhouette of a monkey perched calmly on a dark red rocky ledge against a bright open sky",
          caption: "A visitor to the edge of things.",
        },
        {
          type: "note",
          title: "Field Note · See Smaller Today",
          text: "On your next walk, skip the wide landscape for ten minutes. Look lower — beside walls, under leaves, near steps. Pick one small, living detail and photograph it from its own eye level.",
        },
      ],
    },
    {
      slug: "between-silence-and-stillness",
      title: "Between Silence & Stillness: Why Patience Makes the Frame",
      subtitle: "How waiting ten extra minutes at the water's edge turned an ordinary dusk scene into the lead plate of Quiet Studies.",
      category: "behind-the-shot",
      categoryLabel: "Behind the Shot",
      date: "2026-12-24",
      dateDisplay: "December 24, 2026",
      readTime: "4 min read",
      featured: false,
      cover: "assets/gallery/moored-boat-stillness.webp",
      coverAlt: "Moored canopy boat resting beside a rope pier on calm pale water under warm rim light",
      frameNotes: {
        series: "Quiet Studies",
        mood: "Restrained dusk warmth, silver-blue water",
        focus: "Negative space, rim light & stillness",
      },
      content: [
        {
          type: "p",
          text: "Most photographs are lost in the first thirty seconds of arriving at a location. We see something interesting, raise the camera, press the shutter, and move on. When I stood beside the rope pier watching the moored boat drift gently on pale evening water, the first few frames felt crowded — too much wind on the surface, too little warmth on the canopy.",
        },
        {
          type: "h2",
          text: "Let the scene settle before you shoot",
        },
        {
          type: "p",
          text: "Stillness is not the absence of movement; it is the moment when everything in the frame agrees on a tempo. As the sun dipped lower, the glare flattened out and a thin rim of warm light caught the edge of the boat. The ripples slowed into long, quiet horizontals. That ten-minute pause changed the story from documentation to atmosphere.",
        },
        {
          type: "quote",
          text: "A quiet photograph is rarely taken in a hurry. You have to let the light finish its sentence.",
        },
        {
          type: "image",
          src: "assets/gallery/water-ripple-silence.webp",
          alt: "Single water droplet rising from concentric ripples across calm dusk-toned water",
          caption: "Waiting for a single interruption — one droplet breaking an otherwise flat mirror.",
        },
        {
          type: "h2",
          text: "Building around negative space",
        },
        {
          type: "p",
          text: "In both frames, almost two-thirds of the image is empty water. It can feel risky to leave so much room unused, especially when social feeds reward tight, loud crops. Yet negative space gives the viewer somewhere to breathe. It slows the eye down and makes the smallest subject — a rope line, a concentric ripple — carry emotional weight.",
        },
        {
          type: "note",
          title: "Field Note · Try This Next Time",
          text: "When you reach a location that catches your eye, wait five minutes before taking a serious frame. Notice where the shadows soften, where distractions leave the background, and what single element anchors the story.",
        },
      ],
    },
    {
      slug: "restraint-in-color-grading",
      title: "Why Restraint Makes Cinematic Color Grading Work",
      subtitle: "Strong cinema rarely comes from pushing saturation. It comes from choosing two quiet tones and letting everything else step back.",
      category: "color-and-light",
      categoryLabel: "Color & Light",
      date: "2026-12-18",
      dateDisplay: "December 18, 2026",
      readTime: "5 min read",
      featured: false,
      cover: "assets/gallery/egret-rusted-jetty.webp",
      coverAlt: "Lone white egret perched at the corner of a weathered rust-orange iron jetty over deep teal water",
      frameNotes: {
        series: "Color & Light Study",
        mood: "Rust-orange warmth against deep teal shadows",
        focus: "Color separation & highlight roll-off",
      },
      content: [
        {
          type: "p",
          text: "When people start color grading, the temptation is to treat every slider as a volume knob. More contrast, warmer highlights, heavier teal shadows, louder oranges. The result might pop on a phone screen for half a second, yet it almost always feels synthetic — like the grade is competing with the photograph instead of serving it.",
        },
        {
          type: "h2",
          text: "Find the colors already living in the frame",
        },
        {
          type: "p",
          text: "The white egret on the weathered jetty worked because the contrast was already there before editing began: oxidized rust iron meeting deep green-blue water. My job in post was not to invent a palette, only to quiet the distractions around it and nudge the water slightly deeper so the rust and the bird's feathers could separate naturally.",
        },
        {
          type: "quote",
          text: "If someone immediately notices your color grade before they feel the moment, you probably pushed it ten percent too far.",
        },
        {
          type: "h2",
          text: "Protect your whites and shadows",
        },
        {
          type: "p",
          text: "Cinematic depth lives in the transitions — how a bright feather rolls gently into light grey instead of clipping to harsh white, or how a shadow holds texture instead of collapsing into flat black. Keeping highlights soft and preserving a whisper of detail in the darks is what gives a digital file the calm feel of film.",
        },
        {
          type: "image",
          src: "assets/images/image1.webp",
          alt: "Deep teal rippling river water surface texture",
          caption: "Single-hue texture study: subtle luminance contrast carries the mood without competing colors.",
        },
        {
          type: "note",
          title: "Grading Habit · The 24-Hour Check",
          text: "Finish your grade, step away, and look at the image again the next morning with fresh eyes. Most edits benefit from dialing opacity or saturation back by 15–25%.",
        },
      ],
    },
    {
      slug: "reading-light-in-the-himalayas",
      title: "Reading Light in the Himalayas: Backlight, Haze & Timing",
      subtitle: "Mountain light moves quickly and rarely asks permission. Here is how to shape portraits and landscapes around golden-hour glare and valley haze.",
      category: "composition",
      categoryLabel: "Composition",
      date: "2026-12-10",
      dateDisplay: "December 10, 2026",
      readTime: "4 min read",
      featured: false,
      cover: "assets/images/image10.webp",
      coverAlt: "Misty Himalayan mountain ridges at dusk with a lone paraglider gliding across the sky",
      frameNotes: {
        series: "Kullu & Himachal Notes",
        mood: "Layered atmospheric haze, golden edge light",
        focus: "Backlight positioning & ridge layering",
      },
      content: [
        {
          type: "p",
          text: "Shooting in Kullu and the surrounding valleys teaches you humility about light. Ridges swallow the sun earlier than your weather app promises, mist drifts across a frame in seconds, and midday contrast can feel unforgiving. Yet the exact same conditions that make mountain photography tricky also create its most memorable textures.",
        },
        {
          type: "h2",
          text: "Use haze as depth, not a flaw",
        },
        {
          type: "p",
          text: "Many photographers try to erase atmospheric haze with heavy clarity and dehaze sliders. In the Himalayas, haze is what separates one ridge from the next. Instead of flattening those layers back together, let the foreground stay grounded in deeper shadow while distant peaks fade into softer, cooler silhouettes.",
        },
        {
          type: "image",
          src: "assets/images/image4.webp",
          alt: "Young woman in traditional Himachali shawl backlit by golden hour sun over mountains",
          caption: "Golden-hour backlight turns edges of hair and fabric into a natural rim light.",
        },
        {
          type: "h2",
          text: "Expose for the feeling, not the meter",
        },
        {
          type: "p",
          text: "When placing a subject directly against late-afternoon sun, automatic exposure will either turn the mountains pure white or bury the portrait in mud. Metering slightly for the sky and letting shadows fall gracefully creates warm edge light while preserving the texture of woven shawls, clouds, and ridges behind them.",
        },
        {
          type: "quote",
          text: "You cannot control mountain weather — you can only position yourself where the light turns honest.",
        },
        {
          type: "note",
          title: "Kullu Shoot Timing",
          text: "Because valley walls block low sun early, plan golden-hour portraits 30–45 minutes earlier than flat-land sunset times. Overcast ridges can also produce remarkably soft, painterly skin tones all afternoon.",
        },
      ],
    },
  ],
};
