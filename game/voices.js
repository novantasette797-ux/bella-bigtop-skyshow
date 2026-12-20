window.SkyshowVoices = (() => {
  const bella = {
    opening: [
      "Eyes up, folks! That's my runway!",
      "Bella here. Who ordered the loop?",
      "Hold your hats. I collect loose ones.",
      "First one through gets the big top!",
      "One propeller, two wings, no stage fright.",
      "Maestro, a little louder than the engine!",
      "Let's put a curl in that skyline.",
      "Front row, save me some popcorn!",
    ],

    ring: [
      "Right through the buttonhole!",
      "Threaded it!",
      "That's one for the scrapbook.",
      "Didn't even brush the paint!",
      "Hear that little ding?",
      "Just my size!",
      "A perfect fit for Bella!",
      "Send up another!",
    ],

    combo: [
      "I'm stringing them like pearls!",
      "Keep that drumroll going!",
      "Can you count that fast?",
      "One more for the necklace!",
      "Now we've got a rhythm!",
      "Save some ink for the scorecard!",
      "All in a row!",
      "Don't blink, there's more!",
    ],

    roll: [
      "Which way was up again?",
      "A little twist for the balcony!",
      "There's the ground. There's the sky!",
      "That's how I stir my tea!",
      "Look, no loose change!",
      "Give that horizon a spin!",
      "Still got my goggles!",
      "A corkscrew with wings!",
    ],

    hit: [
      "Oof! That'll buff out.",
      "Who put that there?",
      "My poor paint job!",
      "Easy, little engine.",
      "I meant to do half of that.",
      "Shake it off, Bella.",
      "Just a hiccup!",
      "Somebody catch that rivet!",
    ],

    behind: [
      "Time to reel them in.",
      "I've got a shortcut through the clouds.",
      "Leave a little sky for me!",
      "Here comes the chase!",
      "The last lap's my specialty.",
      "I can see their tail stripes!",
      "Let's close that gap.",
      "Plenty of show left!",
    ],

    lead: [
      "Clear sky ahead!",
      "I get to pick the parade route!",
      "Best view in the house!",
      "Follow the red scarf!",
      "Let's keep this spot.",
      "Wave if you can see me!",
      "First in line for lemonade!",
      "I'll set the tempo!",
    ],

    act1: [
      "Let's wake up the midway!",
      "Start me off with a snare drum!",
      "Watch for the first hoop!",
      "Up past the candy stalls we go!",
      "The big top looks tiny from here!",
      "I can hear the calliope!",
      "Ready for a flying start?",
      "Follow me over the tents!",
    ],

    act2: [
      "Double the tempo, maestro!",
      "Let's give the high wire crew a scare!",
      "Make room for a little fancy flying!",
      "Time to sew those rings together!",
      "Here comes the tricky bit!",
      "Buckle up for the second act!",
      "Even the clowns are watching!",
      "Let's take it up a notch!",
    ],

    act3: [
      "Light the rockets!",
      "One last dance above the tents!",
      "Let's make the rafters shake!",
      "This one's for the back row!",
      "Cue the brass section!",
      "Save your loudest cheer for the finish!",
      "Last chance to steal the show!",
      "Time for my grand finale!",
    ],

    victory: [
      "Take a bow, little plane!",
      "We did it! Hear them roar!",
      "That ribbon's going on my prop!",
      "Send up the confetti!",
      "I'd like to thank my mechanic!",
      "That's a wrap, folks!",
      "I owe you a victory lap!",
      "Best show of the season!",
    ],

    defeat: [
      "Give me a minute and a wrench.",
      "Can we call that rehearsal?",
      "Same sky tomorrow?",
      "I'll get them next time.",
      "Back to the practice field!",
      "There's always another show.",
      "Let's try a different line.",
      "One more run for luck?",
    ],
  }

  const crowd = [
    "Go, Bella, go!",
    "Look at her fly!",
    "Encore! Encore!",
    "Did you see that turn?",
    "Higher! Higher!",
    "She's waving at us!",
    "There goes my hat!",
    "Three cheers for Bella!",
    "What a show!",
    "Do the spin again!",
    "That's our flying ace!",
    "Give her a hand!",
  ]

  const acts = [
    {
      name: 'Midway',
      intro: bella.act1[0],
      crowd: crowd[1],
    },
    {
      name: 'High Wire',
      intro: bella.act2[0],
      crowd: crowd[3],
    },
    {
      name: 'Finale',
      intro: bella.act3[0],
      crowd: crowd[7],
    },
  ]

  function choose(lines, seed) {
    const index = Number.isFinite(seed)
      ? Math.trunc(seed)
      : Math.floor(Math.random() * lines.length)
    const offset = index % lines.length
    return lines.at(offset)
  }

  function pickLine(situation, seed) {
    const lines = bella[situation]
    return choose(Array.isArray(lines) ? lines : bella.opening, seed)
  }

  function crowdLine(seed) {
    return choose(crowd, seed)
  }

  const counts = new Map()

  function cue(event) {
    const index = counts.get(event) || 0
    counts.set(event, index + 1)
    if (event === 'crowd') return crowdLine(index)
    return pickLine(event, index)
  }

  function reset() {
    counts.clear()
  }

  return {
    acts,
    bella,
    crowd,
    pickLine,
    crowdLine,
    cue,
    reset,
  }
})()
