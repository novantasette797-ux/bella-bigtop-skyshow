// Bella's radio and the grandstand share a cue sheet.
window.SkyshowVoices = (() => {
  const acts = [
    {
      name: 'Matinee',
      intro: 'Aim for the stars!',
      crowd: 'Encore, Bella!'
    },
    {
      name: 'Golden Hour',
      intro: 'Race the sunset!',
      crowd: 'One more act!'
    },
    {
      name: 'Fireworks Finale',
      intro: 'Light the sky!',
      crowd: 'Standing ovation!'
    }
  ]

  const lines = {
    ring: [
      'Bullseye!',
      'Right through!',
      'Gold suits me!',
      'Threaded it!',
      'Star struck!',
      'One for the front row!',
      'Look at that shine!',
      'A perfect fit!'
    ],
    combo: [
      'On a streak!',
      'Keep ’em coming!',
      'Top of the bill!',
      'Follow that gold!',
      'Just like rehearsal!',
      'Watch this, Ma!',
      'Hear them roar!',
      'We’re flying now!'
    ],
    miss: [
      'Next one’s mine!',
      'A little wide!',
      'Back on course!',
      'Who moved that?',
      'Eyes ahead!',
      'Plenty more stars!',
      'Shake it off!',
      'Steady, Bella!'
    ],
    hit: [
      'Oof! My wings!',
      'Hold on tight!',
      'Lost a rivet!',
      'That’ll buff out!',
      'Mind the paint!',
      'I felt that!',
      'Easy there!',
      'Still flying!'
    ],
    last: [
      'One heart left!',
      'Careful now!',
      'Nurse her home!',
      'Hold together!',
      'Easy on the wings!',
      'Last chance!',
      'No more bumps!',
      'Keep her steady!'
    ],
    roll: [
      'Wheeee!',
      'Upside down!',
      'Ta-da!',
      'Look, no hands!',
      'Round we go!',
      'Did you see that?',
      'What a spin!',
      'Hello, down there!'
    ],
    boost: [
      'Full throttle!',
      'Eat my smoke!',
      'Here comes the wind!',
      'Faster, faster!',
      'Hang on!',
      'Zoom!',
      'Mind my scarf!',
      'Make way!'
    ],
    snack: [
      'Fresh popcorn!',
      'Extra butter!',
      'Save some for later!',
      'Sweet and salty!',
      'Snack break!',
      'Hot and fresh!',
      'Pop goes the corn!',
      'For the crew!'
    ],
    flag: [
      'Got the flag!',
      'Wave it high!',
      'A souvenir!',
      'Red for luck!',
      'Flying colors!',
      'Another pennant!',
      'For my hangar!',
      'Catch of the day!'
    ],
    cheer: [
      'Bravo!',
      'Bella! Bella!',
      'What a show!',
      'Get her a medal!',
      'Hip hip hooray!',
      'Again! Again!',
      'She’s a star!',
      'Three cheers!'
    ],
    defeat: [
      'One more try?',
      'Back to the hangar!',
      'Pass the wrench!',
      'Time for repairs!',
      'See you next show!',
      'Let’s try that again!',
      'A bumpy landing!',
      'Curtain down!'
    ],
    victory: [
      'Take a bow!',
      'What a crowd!',
      'We did it!',
      'See you next season!',
      'Thanks for flying!',
      'That’s a wrap!',
      'Best show ever!',
      'We made it!'
    ]
  }

  // Cycle independently so a string of rings never repeats one call.
  const counts = {}
  function cue(event) {
    const bank = lines[event]
    const index = counts[event] || 0
    counts[event] = (index + 1) % bank.length
    return bank[index]
  }

  function reset() {
    for (const key of Object.keys(counts)) {
      counts[key] = 0
    }
  }

  return { acts, cue, reset }
})()
