window.SkyshowCrowd = (() => {
  // Each roll adds 25 cheer. The fourth pays out and resets the meter.
  // Keep the full-meter mood available for the payout and results screen.
  const moods = [
    {
      threshold: 0,
      label: 'CROWD',
      reaction: 'The front row leans over the rail.',
    },
    {
      threshold: 25,
      label: 'CLAPPING',
      reaction: 'A few hands clap in time with the propeller.',
    },
    {
      threshold: 50,
      label: 'CHEERING',
      reaction: 'The bleachers answer with a whistle.',
    },
    {
      threshold: 75,
      label: 'ROARING',
      reaction: 'Even the brass band gets drowned out.',
    },
    {
      threshold: 100,
      label: 'BRAVO!',
      reaction: 'A hundred straw hats take flight!',
    },
  ]

  // Thresholds are inclusive. Between rolls, keep the last earned mood.
  function moodFor(cheer) {
    for (let i = moods.length - 1; i > 0; i--) {
      if (cheer >= moods[i].threshold) return moods[i].label
    }
    return moods[0].label
  }

  // The flight state uses zero-based indices in SkyshowVoices.acts order.
  const banners = [
    {
      act: 'Midway',
      text: 'BELLA OWNS THE MIDWAY!',
    },
    {
      act: 'High Wire',
      text: 'NO NET NEEDED!',
    },
    {
      act: 'Finale',
      text: 'ONE MORE LOOP FOR THE ROAD!',
    },
  ]

  const welcome = 'WELCOME TO THE SKYSHOW!'

  function bannerFor(act) {
    const banner = Number.isInteger(act)
      ? banners[act]
      : banners.find(entry => entry.act === act)
    return banner?.text ?? welcome
  }

  const colors = {
    cherry: '#ed4058',
    coral: '#ff7171',
    gold: '#ffcf47',
    cream: '#fff4ce',
    mint: '#48efcf',
    sky: '#65baff',
    plum: '#693d73',
    navy: '#25203f',
  }

  // Flag stripes run from the pole out to the tip.
  const palettes = [
    [
      colors.cherry,
      colors.cream,
      colors.gold,
    ],
    [
      colors.navy,
      colors.mint,
      colors.cream,
    ],
    [
      colors.gold,
      colors.plum,
      colors.coral,
    ],
    [
      colors.sky,
      colors.cream,
      colors.cherry,
    ],
    [
      colors.mint,
      colors.navy,
      colors.gold,
    ],
    [
      colors.coral,
      colors.cream,
      colors.plum,
    ],
  ]

  // A seat keeps its colors across frames, including seats left of zero.
  function flagPalette(seed) {
    const seat = Number.isFinite(seed) ? Math.trunc(seed) : 0
    const index = seat % palettes.length
    return palettes.at(index).slice()
  }

  // The combo meter fills at five rings.
  const chants = [
    'Go, Bella, go!',
    'One down, wings up!',
    'Two in a row!',
    'Three! Three! Make it four!',
    'Four rings, one more!',
    'Five for five! Take a bow!',
  ]

  const encore = [
    'Round again!',
    'Keep those wings singing!',
    'Bella! Bella! Bella!',
    'All the way to the stars!',
  ]

  function chantFor(combo) {
    if (!Number.isFinite(combo) || combo <= 0) return chants[0]
    const rings = Math.floor(combo)
    if (rings < chants.length) return chants[rings]

    const extra = rings - chants.length
    return encore[extra % encore.length]
  }

  return {
    moods,
    banners,
    colors,
    moodFor,
    bannerFor,
    flagPalette,
    chantFor,
  }
})()
