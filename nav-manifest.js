window.NAV_MANIFEST = {
 "home": {
  "label": "The Lens",
  "id": "homeBtn",
  "title": "Back to the lens",
  "onclick": "document.querySelectorAll('.codex.open,.shOverlay.open').forEach(function(o){o.classList.remove('open');});",
  "cls": "sbHome"
 },
 "lens": {
  "g": "lens",
  "label": "The Lens",
  "collapsed": true
 },
 "groups": [
  {
   "g": "sch",
   "label": "Life School",
   "collapsed": true,
   "items": [
    {
     "label": "Source School",
     "id": "sourcecourseBtn",
     "title": "The Source School — a course on the human relationship to Source, taken one lesson at a time",
     "cls": "seedHdr"
    },
    {
     "label": "Seed School",
     "id": "seedCourseBtn",
     "title": "Seed School — the ToE Seed taught in everyday words, a short lesson at a time",
     "cls": "seedHdr"
    },
    {
     "label": "Signal School",
     "id": "signalcourseBtn",
     "title": "Signal School — the middle word of Seed, Signal and Source: what gets through, what gets lost, and how to tell the difference, one lesson at a time",
     "cls": "seedHdr"
    },
    {
     "label": "Search School",
     "id": "searchcourseBtn",
     "title": "Search School — On Searching taught in everyday words",
     "cls": "seedHdr"
    },
    {
     "label": "Truth School",
     "id": "truthcourseBtn",
     "title": "Truth School — the framework's sharpest book taught gently, with its pillars, its uncomfortable connections and its truths about the self",
     "cls": "seedHdr"
    },
    {
     "label": "Collective School",
     "id": "collectivecourseBtn",
     "title": "Collective School — Fragments of One Map: what the world's sacred writings keep agreeing on, where they part, and how to test it",
     "cls": "seedHdr"
    },
    {
     "label": "Quantum School",
     "id": "quantumcourseBtn",
     "title": "Quantum School — the whole of quantum physics in everyday words, without skipping the hard parts",
     "cls": "seedHdr"
    },
    {
     "label": "SI School",
     "id": "sischoolBtn",
     "title": "SI School — Super Intelligence, which is to say AI: the whole of it in everyday words, from the fruit of the tree down to the soil",
     "cls": "seedHdr",
     "also": [
      "Super Intelligence School",
      "AI School",
      "artificial intelligence"
     ]
    },
    {
     "label": "Learning Paths",
     "id": "learnpathsBtn",
     "title": "Learning Paths — every subject walked as a path, with a tree that lights a leaf for each part you have opened"
    }
   ],
   "schools": [
    {
     "g": "emfsch",
     "label": "EMF School",
     "collapsed": true
    },
    {
     "g": "mindsch",
     "label": "Mind School",
     "collapsed": true
    }
   ],
   "sub": [
    {
     "g": "em",
     "label": "EMF",
     "school": "emfsch",
     "collapsed": true,
     "items": [
      {
       "label": "EMF — A Full Course",
       "id": "tp_emfBtn",
       "title": "EMF — A Full Course: the physics, and what the health science actually shows"
      },
      {
       "label": "EMF — Interesting Things",
       "id": "tp_emfwondersBtn",
       "title": "EMF — Interesting Things: the wonders of the electromagnetic world"
      },
      {
       "label": "Animals That Sense the Field",
       "id": "tp_emfanimalsBtn",
       "title": "Animals That Sense the Field — the creatures that steer by the Earth's magnetism or feel electricity in the water, and whether people sense the field at all"
      },
      {
       "label": "The Earth's Magnetic Field",
       "id": "tp_earthfieldBtn",
       "title": "The Earth's Magnetic Field — how the planet's core makes its magnetism, how the field shields us and gives us the aurora, and how the poles wander and sometimes flip"
      },
      {
       "label": "The Compass",
       "id": "tp_compassBtn",
       "title": "The Compass — the story of the instrument from the first lodestone to the one in your phone, and how to take a good bearing with a map"
      },
      {
       "label": "Wireless Power",
       "id": "tp_wirelesspowerBtn",
       "title": "Wireless Power — how energy gets sent without wires, from phone chargers and cooktops to cars and beamed power, and how far physics lets it go"
      },
      {
       "label": "The Quiet Zones",
       "id": "tp_quietzonesBtn",
       "title": "The Quiet Zones — the places kept free of signals for radio astronomy, and the people who go there"
      },
      {
       "label": "EMF at Work",
       "id": "tp_emfworkBtn",
       "title": "EMF at Work — the jobs that put people closest to strong fields, and the limits and protections set for those workers"
      },
      {
       "label": "Room by Room",
       "id": "tp_roombyroomBtn",
       "title": "Room by Room — what the things in a home give off, how far it reaches, and how that compares with the limits"
      },
      {
       "label": "Questions People Ask",
       "id": "tp_emfquestionsBtn",
       "title": "Questions People Ask — the common questions about EMF, from phones and Wi-Fi to power lines and shielding, each answered plainly"
      }
     ]
    },
    {
     "g": "ss",
     "label": "Signals &amp; Spectrum",
     "school": "emfsch",
     "collapsed": true,
     "items": [
      {
       "label": "The Whole EMF Spectrum",
       "id": "tp_emfspectrumBtn",
       "title": "The Whole EMF Spectrum — a band-by-band tour from radio to gamma"
      },
      {
       "label": "The Ends of the Spectrum",
       "id": "tp_spectrumendsBtn",
       "title": "The Ends of the Spectrum — the extreme edges and what lies beyond"
      },
      {
       "label": "Signals of All Sorts",
       "id": "tp_signalsBtn",
       "title": "Signals of All Sorts — how information is carried, from smoke to fibre-optic light"
      },
      {
       "label": "Radio",
       "id": "tp_radioBtn",
       "title": "Radio — how invisible waves carry sound and signals across the world"
      },
      {
       "label": "Shortwave Listening",
       "id": "tp_shortwaveBtn",
       "title": "Shortwave Listening — hearing the world on a small radio: why the short waves travel so far, the great broadcasters and what is still on the air, and the hobby of listening"
      },
      {
       "label": "Ham Radio",
       "id": "tp_hamradioBtn",
       "title": "Ham Radio — amateur radio, and how to reach people around the world from a station of your own"
      },
      {
       "label": "Software-Defined Radio",
       "id": "tp_sdrBtn",
       "title": "Software-Defined Radio — how a radio became a program, from the laboratories to the cheap receiver sticks, and what people listen to with one"
      },
      {
       "label": "Communications",
       "id": "tp_communicationsBtn",
       "title": "Communications — how humanity connects, from the telegraph to the internet"
      },
      {
       "label": "Radar",
       "id": "tp_radarBtn",
       "title": "Radar — finding things by their echoes, from Chain Home and Canada's wartime radar to weather radar, the speed gun and radar from space"
      },
      {
       "label": "GPS and the Navigation Signals",
       "id": "tp_gnssBtn",
       "title": "GPS and the Navigation Signals — how a receiver works out where it is by listening to clocks in orbit, how people found their way before it, and what depends on it now"
      },
      {
       "label": "Time Signals",
       "id": "tp_timesignalsBtn",
       "title": "Time Signals — how the world agrees on the time, from noon guns and railway time to atomic clocks, leap seconds and the stations that broadcast the time"
      },
      {
       "label": "Lighthouses and the Signals of the Sea",
       "id": "tp_lighthousesBtn",
       "title": "Lighthouses and the Signals of the Sea — the lights, sounds and signals that keep people alive on the water, Canada's lights and keepers, and the distress signals"
      },
      {
       "label": "Codes and Ciphers",
       "id": "tp_ciphersBtn",
       "title": "Codes and Ciphers — hiding what you write and reading what others hid, from Caesar to Enigma, the code talkers and the encryption that keeps messages private now"
      },
      {
       "label": "Talking Drums",
       "id": "tp_talkingdrumsBtn",
       "title": "Talking Drums — the dùndún, the atumpan and drum names"
      },
      {
       "label": "Smoke Signals and Beacon Chains",
       "id": "tp_beaconsBtn",
       "title": "Smoke Signals and Beacon Chains — fires on hills, the Armada and the conclave smoke"
      },
      {
       "label": "Numbers Stations",
       "id": "tp_numbersstationsBtn",
       "title": "Numbers Stations — the shortwave voices that read numbers to someone you will never meet: what is known about them, what is guessed and what is legend"
      },
      {
       "label": "Radio Astronomy",
       "id": "tp_radioastronomyBtn",
       "title": "Radio Astronomy — how the radio sky was found and how it is heard, from Jansky's hiss to pulsars, fast radio bursts and the arrays that act as one telescope"
      }
     ]
    },
    {
     "g": "ef",
     "label": "Energy, Frequency &amp; Mind",
     "school": "mindsch",
     "collapsed": true,
     "items": [
      {
       "label": "Energy",
       "id": "tp_energyBtn",
       "title": "Energy — the capacity to do work: the currency of the universe (and 'life energy')"
      },
      {
       "label": "Frequency",
       "id": "tp_frequencyBtn",
       "title": "Frequency — the rate of repetition in sound, light and waves (and its metaphor)"
      },
      {
       "label": "Vibration",
       "id": "tp_vibrationBtn",
       "title": "Vibration — oscillation and waves, from atoms to music to 'good vibrations'"
      },
      {
       "label": "Coherence: How a Body and a Life Hold Together",
       "id": "tp_coherenceBtn",
       "title": "Coherence: How a Body and a Life Hold Together — how a body and a life fall into step"
      },
      {
       "label": "Tuning Forks and the Body",
       "id": "tp_tuningforksBtn",
       "title": "Tuning Forks and the Body — the fork, the pitch, the body and the claims"
      },
      {
       "label": "Electricity",
       "id": "tp_electricityBtn",
       "title": "Electricity — the flow of charge that powers the world, from atoms to the grid"
      },
      {
       "label": "Nikola Tesla",
       "id": "tp_teslaBtn",
       "title": "Nikola Tesla — the visionary inventor: the real genius and the myth"
      },
      {
       "label": "Bioelectricity",
       "id": "tp_bioelectricBtn",
       "title": "Bioelectricity — the body's own electricity, from single cells to the nerves, heart and brain, its part in healing and regrowth, its medical uses, and the claims made for it"
      },
      {
       "label": "Light, Colour and Mood",
       "id": "tp_lightmoodBtn",
       "title": "Light, Colour and Mood — how light sets the body clock and moves our mood, from dark northern winters and light boxes to screens and daylight indoors, and what colour really does",
       "also": [
        "color"
       ]
      },
      {
       "label": "Music, Sound, the Brain &amp; the Mind",
       "id": "tp_musicbrainBtn",
       "title": "Music, Sound, the Brain and the Mind — why music moves us, how it reaches the body, our feelings and our memories, its uses in medicine, and what to make of the claims about special frequencies"
      },
      {
       "label": "Every Age Dresses the Life Force in Its Newest Physics",
       "id": "tp_lifeforcedressBtn",
       "title": "Every Age Dresses the Life Force in Its Newest Physics — how magnetism, electricity, radium, radio, quantum and frequency were each borrowed for the life force"
      },
      {
       "label": "Answers About Fields and Sound in the Wrong Room",
       "id": "tp_fieldroomsBtn",
       "title": "Answers About Fields and Sound in the Wrong Room — settled findings about fields and sound that another discipline argues without"
      },
      {
       "label": "The Planet’s Own Hum, and the Hums Nobody Can Find",
       "id": "tp_planethumBtn",
       "title": "The Planet’s Own Hum, and the Hums Nobody Can Find — the Earth's ringing and humming, the sea's roar, booming dunes and the hums some people hear"
      },
      {
       "label": "The Instruments That Saw What Was Not There",
       "id": "tp_sawnotthereBtn",
       "title": "The Instruments That Saw What Was Not There — imaginary rays, water that remembered, and the real faint things experts dismissed"
      },
      {
       "label": "A Century of New Fields and Lost Quiet",
       "id": "tp_newfieldsBtn",
       "title": "A Century of New Fields and Lost Quiet — the grid's hum, a sky full of radio, and the lost dark and the lost quiet since 1880"
      },
      {
       "label": "The Shape of What We Do Not Know About Fields, Frequency and Energy",
       "id": "tp_fieldsunknownBtn",
       "title": "The Shape of What We Do Not Know About Fields, Frequency and Energy — where knowledge of fields, frequency and energy thins out, and what would fill the blanks"
      },
      {
       "label": "Consciousness Theories",
       "id": "tp_consciousnessBtn",
       "title": "Consciousness Theories — the hard problem and the great theories of mind"
      },
      {
       "label": "Consciousness Outside the Brain",
       "id": "tp_outsidebrainBtn",
       "title": "Consciousness Outside the Brain — whether the brain makes the mind or receives it, with all the arguments on both sides"
      },
      {
       "label": "Panpsychism and Idealism",
       "id": "tp_panpsychismBtn",
       "title": "Panpsychism and Idealism — the two old answers that put mind first"
      },
      {
       "label": "Whitehead and Process Philosophy",
       "id": "tp_whiteheadBtn",
       "title": "Whitehead and Process Philosophy — a world of events rather than things"
      },
      {
       "label": "Wave Function Collapse",
       "id": "tp_collapseBtn",
       "title": "Wave Function Collapse — the puzzle of what happens when a quantum system is measured, the different ways of explaining it, the experiments, and the idea that consciousness is what makes it happen"
      },
      {
       "label": "Anaesthesia and Unconsciousness",
       "id": "tp_anaesthesiaBtn",
       "title": "Anaesthesia and Unconsciousness — what a general anaesthetic does to the brain, the patients who stay aware under it, and what it all teaches about consciousness"
      },
      {
       "label": "Carhart-Harris &amp; the Default Mode Network",
       "id": "tp_carhartharrisBtn",
       "title": "Robin Carhart-Harris and the Default Mode Network — the scientist and the brain network he studies, his idea that psychedelics loosen the brain's fixed beliefs, the trials, and his critics"
      },
      {
       "label": "Psilocybin and the Expanding Self",
       "id": "tp_psilocybinBtn",
       "title": "Psilocybin and the Expanding Self — what the experience is like, how the sense of self loosens and what follows, what the trials found, and the cautions that go with it"
      },
      {
       "label": "How Psychedelics Rewire the Brain",
       "id": "tp_psychbrainBtn",
       "title": "How Psychedelics Rewire the Brain — receptors inside the cell, new branches, reopened windows"
      },
      {
       "label": "The Entheogens",
       "id": "tp_entheogensBtn",
       "title": "The Entheogens — the sacred plants, fungi and synthetic substances, the traditions and the science around each, and the law and the cautions that go with them"
      },
      {
       "label": "Altered States Without Drugs",
       "id": "tp_alteredstatesBtn",
       "title": "Altered States Without Drugs — reaching an altered state through drumming, dance, breathing, meditation, floating, hypnosis or the edge of sleep, and what brain studies show is happening"
      },
      {
       "label": "The Perennial Philosophy and Integral Thought",
       "id": "tp_perennialBtn",
       "title": "The Perennial Philosophy and Integral Thought — one truth beneath every tradition, and its critics"
      },
      {
       "label": "The Noetic Sciences",
       "id": "tp_noeticBtn",
       "title": "The Noetic Sciences — what the word means, Mitchell and his Institute, what the field has studied and found, its critics, and how much of it holds up"
      },
      {
       "label": "Parapsychology: The Evidence and the Critics",
       "id": "tp_parapsychBtn",
       "title": "Parapsychology: The Evidence and the Critics — the laboratory study of mind beyond the senses"
      },
      {
       "label": "Near-Death Experiences",
       "id": "tp_ndeBtn",
       "title": "Near-Death Experiences — what people report when they come close to dying"
      },
      {
       "label": "Reincarnation Research",
       "id": "tp_reincarnationBtn",
       "title": "Reincarnation Research — the cases, the researchers and the critics"
      },
      {
       "label": "Synchronicity",
       "id": "tp_synchronicityBtn",
       "title": "Synchronicity — meaningful coincidence as Jung and Pauli thought about it, the I Ching, the plain odds and the psychology behind coincidences, and what they mean to people"
      },
      {
       "label": "Qi, Prana and the Subtle Body",
       "id": "tp_subtlebodyBtn",
       "title": "Qi, Prana and the Subtle Body — the idea of a life energy as each tradition understands it, and what trials of acupuncture, tai chi and Reiki have found"
      },
      {
       "label": "The Pineal Gland",
       "id": "tp_pinealBtn",
       "title": "The Pineal Gland — the gland that makes melatonin at night, the old ideas of it as the seat of the soul and the third eye, and how the modern claims about it hold up"
      },
      {
       "label": "Sacred Geometry",
       "id": "tp_sacredgeoBtn",
       "title": "Sacred Geometry — the real mathematics and the mystical tradition of form"
      },
      {
       "label": "Crystals",
       "id": "tp_crystalsBtn",
       "title": "Crystals — how crystals grow, the quartz in clocks and the crystals in chips and screens, the old lore of stones, and what tests of crystal healing found"
      },
      {
       "label": "Dowsing",
       "id": "tp_dowsingBtn",
       "title": "Dowsing — searching for water and ore with a forked stick, rods or a pendulum, why the hands seem to move by themselves, what the tests showed, and the fake bomb detectors built on it"
      }
     ]
    },
    {
     "g": "psy",
     "label": "Mind &amp; Psychology",
     "school": "mindsch",
     "collapsed": true,
     "items": [
      {
       "label": "Introductory Psychology",
       "id": "tp_intropsychBtn",
       "title": "Introductory Psychology — the whole field in one tour, what it knows and how it knows it"
      },
      {
       "label": "The Brain: Everything Remarkable",
       "id": "tp_brainwondersBtn",
       "title": "The Brain: Everything Remarkable About It — the amazing things a brain can do, and the common myths about it set straight"
      },
      {
       "label": "Neuroplasticity",
       "id": "tp_neuroplasticityBtn",
       "title": "Neuroplasticity — how the brain changes with experience, learning and injury, the windows of childhood, recovery after a stroke, brain training, sleep and ageing, and the limits of the talk about rewiring"
      },
      {
       "label": "Cognitive Psychology",
       "id": "tp_cognitivepsychBtn",
       "title": "Cognitive Psychology — the science of thinking, from how we pay attention and remember to how we use language and make judgements"
      },
      {
       "label": "Psychology of Perception",
       "id": "tp_perceptionpsychBtn",
       "title": "Psychology of Perception — how the senses build the world we experience, and the illusions that fool them"
      },
      {
       "label": "Memory",
       "id": "tp_memoryBtn",
       "title": "Memory: How It Works and How It Fails — how remembering works, why memories get rebuilt and can turn false, what that means in court, how memory changes over a life, and what helps"
      },
      {
       "label": "The Revised Past",
       "id": "tp_revisedpastBtn",
       "title": "The Revised Past — how people rewrite their own past as time goes on, letting the hurt fade, keeping the credit and lending out the blame, and how therapy can ease a memory without changing what happened"
      },
      {
       "label": "My Special Spot",
       "id": "tp_specialspotBtn",
       "title": "My Special Spot — why the place that feels like nobody else's is so much like everyone else's favourite place, and why the feeling is still one's own"
      },
      {
       "label": "Sleep &amp; Dreams",
       "id": "tp_sleepBtn",
       "title": "Sleep and Dreams — why we sleep and how the night unfolds, what dreams might be, lucid dreams and sleep paralysis, and what helps when sleep goes wrong"
      },
      {
       "label": "Two Sleeps: A History of the Night",
       "id": "tp_twosleepsBtn",
       "title": "Two Sleeps: A History of the Night — how people slept before the lamps"
      },
      {
       "label": "Emotions",
       "id": "tp_emotionsBtn",
       "title": "Emotions — what an emotion really is, how it lives in the brain and the body, whether the faces we make are the same everywhere, how people manage their feelings, and how cultures differ"
      },
      {
       "label": "Motivation",
       "id": "tp_motivationBtn",
       "title": "Motivation — what moves people to act, from basic drives and Maslow's needs to rewards, goals and real interest, and what testing shows about willpower and grit"
      },
      {
       "label": "Personality",
       "id": "tp_personalityBtn",
       "title": "Personality: What Holds and What Sells — the five main traits, where they come from and how much they change, and which personality tests really measure something and which are just selling"
      },
      {
       "label": "The Actual Female Mind",
       "id": "tp_femalemindBtn",
       "title": "The Actual Female Mind — what the evidence shows about how women think and feel"
      },
      {
       "label": "The Actual Male Mind",
       "id": "tp_malemindBtn",
       "title": "The Actual Male Mind — what the evidence shows about how men think and feel"
      },
      {
       "label": "Developmental Psychology",
       "id": "tp_devpsychBtn",
       "title": "Developmental Psychology — how a child grows from before birth through adolescence, Piaget and Vygotsky, what babies know, attachment and temperament, language, play, screens and the myths"
      },
      {
       "label": "Parenting: What the Research Says",
       "id": "tp_parentingBtn",
       "title": "Parenting: What the Research Says — the parent's side, from the first year to grown children"
      },
      {
       "label": "The Life Course &amp; Middle Age",
       "id": "tp_lifecourseBtn",
       "title": "The Life Course and Middle Age — a whole life from birth to old age seen from the middle, why the midlife crisis mostly is not one, how happiness dips and rises again, and the body and mind at fifty"
      },
      {
       "label": "Ageing &amp; Longevity",
       "id": "tp_ageingBtn",
       "title": "Ageing and Longevity: What Is Known and What Is Sold — why we age, what really predicts a long and healthy life, how body and mind change with the years, and what the anti-ageing industry is selling",
       "also": [
        "aging"
       ]
      },
      {
       "label": "Social Psychology",
       "id": "tp_socialpsychBtn",
       "title": "Social Psychology: The Classic Experiments and What Replicated — the famous studies of conformity, obedience, bystanders, persuasion and group loyalty, and which still hold up after the replication crisis"
      },
      {
       "label": "Moral Psychology",
       "id": "tp_moralpsychBtn",
       "title": "Moral Psychology — how people come to call things right and wrong, from children's games and Kohlberg's ladder to gut feelings, disgust and the trolley problem, and what it means for being a decent person"
      },
      {
       "label": "Habits &amp; Behaviour Change",
       "id": "tp_habitsBtn",
       "title": "Habits and Behaviour Change: The Evidence — how habits form, why good intentions so often fall short, what really works to change behaviour, and the nudges and habits that products are designed to create",
       "also": [
        "behavior"
       ]
      },
      {
       "label": "Addiction: What the Science Says",
       "id": "tp_addictionBtn",
       "title": "Addiction: What the Science Says — what it is, who it affects, and the ways out"
      },
      {
       "label": "Procrastination",
       "id": "tp_procrastinationBtn",
       "title": "Procrastination — why people put off what they mean to do, why it has more to do with feelings than with laziness, what it costs, and what actually helps"
      },
      {
       "label": "Decisions",
       "id": "tp_decisionsBtn",
       "title": "Decisions — how people really make choices, when good enough is good enough, why losses weigh more than gains, regret and group decisions, and the tools that help"
      },
      {
       "label": "Expertise",
       "id": "tp_expertiseBtn",
       "title": "Expertise — how people become experts, what the chess studies and the famous ten thousand hours really show, the part talent plays, and how to get good at something"
      },
      {
       "label": "Intuition",
       "id": "tp_intuitionBtn",
       "title": "Intuition — knowing something without knowing how, from gut feelings and first impressions to the fire commanders who sense danger, and when an expert's intuition can be trusted"
      },
      {
       "label": "Creativity",
       "id": "tp_creativityBtn",
       "title": "Creativity — where new and useful ideas come from, how they arrive after a pause or in a flash of insight, the link with mental health, and creativity in groups and with age"
      },
      {
       "label": "Curiosity",
       "id": "tp_curiosityBtn",
       "title": "Curiosity — the urge to know, why a gap in what we know pulls at us, what curiosity does in the brain and for memory, children's questions, and how it changes over a life"
      },
      {
       "label": "Flow",
       "id": "tp_flowBtn",
       "title": "Flow — the state of being completely absorbed in what you are doing, as Csikszentmihalyi studied it, when it comes at work, in sport, music and games, and its darker side"
      },
      {
       "label": "Awe",
       "id": "tp_aweBtn",
       "title": "Awe — the feeling of standing before something too big to take in, how it makes the self feel small, what the research really shows, and how to find it in an ordinary week"
      },
      {
       "label": "Optimism and Pessimism",
       "id": "tp_optimismBtn",
       "title": "Optimism and Pessimism — expecting the best and expecting the worst, learned helplessness and how people explain bad luck, the optimism bias, the health studies as they really are, and whether optimism can be learned"
      },
      {
       "label": "Resilience",
       "id": "tp_resilienceBtn",
       "title": "Resilience — how people do well when life goes badly, the children of Kauai and the ordinary things that protect us, growth after trauma, and getting through an ordinary hard time"
      },
      {
       "label": "Shame and Guilt",
       "id": "tp_shameguiltBtn",
       "title": "Shame and Guilt — the difference between doing a bad thing and feeling you are bad, embarrassment and pride, what each feeling leads to, apology and forgiveness, and being kind to yourself"
      },
      {
       "label": "Openness",
       "id": "tp_opennessBtn",
       "title": "Openness — the trait psychologists found, where it comes from, chills and creativity, thinking against yourself, open but not empty, meeting people unlike you, beginner's mind and Keats's negative capability, and growing more open"
      },
      {
       "label": "Vulnerability",
       "id": "tp_vulnerabilityBtn",
       "title": "Vulnerability — being at risk and choosing to be seen, why rejection hurts, how closeness is built, the thirty-six questions, the beautiful mess effect, asking for help, shame and saying it out loud, when to keep the door closed, and kintsugi"
      },
      {
       "label": "Integrity",
       "id": "tp_integrityBtn",
       "title": "Integrity — whole not perfect, how decent people slip, keeping your word, Asch, Milgram and the pilot at My Lai, cognitive dissonance, what a real apology holds, satya, the Quakers and makoto, and living in one piece"
      },
      {
       "label": "Authenticity",
       "id": "tp_authenticityBtn",
       "title": "Authenticity — sincerity and authenticity, Polonius, Kierkegaard, Heidegger and Sartre's waiter, what psychology has measured, the true self as the good self, masks and roles, authenticity for sale, the true and false self in the traditions, and becoming who you are"
      },
      {
       "label": "Anger: What It Is and What to Do With It",
       "id": "tp_angerBtn",
       "title": "Anger: What It Is and What to Do With It — what it is, what it does, and what helps"
      },
      {
       "label": "Overthinking",
       "id": "tp_overthinkingBtn",
       "title": "Overthinking — why the mind gets stuck worrying, replaying and second-guessing, what it costs, and what has really been shown to help"
      },
      {
       "label": "Mental Health",
       "id": "tp_mentalhealthBtn",
       "title": "Mental Health: What the Science Says — what is known about depression, anxiety and other conditions, the medicines and the therapies, preventing suicide, and the causes that lie outside the brain"
      },
      {
       "label": "Placebo &amp; Mind–Body",
       "id": "tp_placeboBtn",
       "title": "Placebo and the Mind–Body Evidence — the clearest proven way the mind affects the body, how it works and where it stops, its opposite the nocebo, the part ritual plays, and the claims about cancer and prayer"
      },
      {
       "label": "Pain: How It Works",
       "id": "tp_painBtn",
       "title": "Pain: How It Works — why the brain makes it, and what helps"
      },
      {
       "label": "Itch: The Neglected Sense",
       "id": "tp_itchtabBtn",
       "title": "Itch: The Neglected Sense — why we itch, and why scratching feels so good"
      },
      {
       "label": "Meditation: The Science",
       "id": "tp_meditationsciBtn",
       "title": "Meditation: The Science — what the research on meditation really found and what it did not, why the big brain claims fell apart, the side effects, and the industry around it"
      },
      {
       "label": "Grief &amp; Loss",
       "id": "tp_griefBtn",
       "title": "Grief and Loss — what grief is really like, why the famous stages were never meant for the grieving, how most people come through it, when it lingers, and how cultures mourn"
      },
      {
       "label": "Death",
       "id": "tp_deathBtn",
       "title": "Death: What the Traditions and the Sciences Say — what death is, how people in Canada die and are cared for at the end, medical assistance in dying, what the mind goes through near the end, and the afterlives the traditions describe"
      },
      {
       "label": "Freud &amp; Psychoanalysis",
       "id": "tp_freudBtn",
       "title": "Freud and Psychoanalysis — Freud's life and ideas, the movement he built, the talking cure, his critics, and what has held up under testing"
      },
      {
       "label": "Jung &amp; Depth Psychology",
       "id": "tp_jungBtn",
       "title": "Carl Jung and Depth Psychology — the life and ideas of Jung, from the archetypes and the Self to the Red Book years and his turn to alchemy and synchronicity, and how much of it holds up"
      },
      {
       "label": "Related Types of Psychology",
       "id": "tp_relatedpsychBtn",
       "title": "Related Types of Psychology — the many branches and schools of psychology, the ways it is put to work, and the fringe at its edges"
      },
      {
       "label": "The Psychology of Money",
       "id": "tp_moneypsychBtn",
       "title": "The Psychology of Money — how people think and feel about money, whether it buys happiness, spending on others and on time, saving, scarcity and debt, money in couples, and gambling"
      },
      {
       "label": "Logical Fallacies",
       "id": "fallaciesBtn",
       "title": "Logical fallacies — how arguments go wrong, and why the broken ones persuade"
      },
      {
       "label": "Human Mental Traps",
       "id": "trapsBtn",
       "title": "Human mental traps — the loops minds fall into, and how the exits actually work"
      },
      {
       "label": "Biases",
       "id": "biasesBtn",
       "title": "Cognitive and social biases — the biases that held up in research, the ones that did not, and what really helps reduce them"
      },
      {
       "label": "Cognitive Illusions",
       "id": "illusionsBtn",
       "title": "Cognitive illusions and delusions — how the mind's ordinary way of building the world can slip into error, and how error can slip into illness"
      },
      {
       "label": "Twins Raised Apart",
       "id": "tp_twinsapartBtn",
       "title": "Twins Raised Apart — what identical twins raised in different homes reveal about genes, upbringing and chance"
      },
      {
       "label": "Attention: The Gate to Awareness",
       "id": "tp_attentionBtn",
       "title": "Attention: The Gate to Awareness — the senses deliver millions of bits a second and behaviour runs at about ten. Cherry's cocktail party and a name breaking through, Posner's spotlight that moves without the eyes, four dots at once, Treisman's pop-out and illusory conjunctions, rare targets missed at airports, the gorilla and the radiologists, the stranger swapped behind a door, the attentional blink, neglect and the square in Milan, circuit breakers in the brain, neurons that turn up the gain, attention sampling in rhythm, attention and awareness pulled apart, the global workspace and its rivals, the attention schema, the cooperative eye, attention across a life, a poverty of attention, video games, retreats and parks, and Weil and Murdoch on attention as care"
      },
      {
       "label": "How the Senses Build a World",
       "id": "tp_bestguessBtn",
       "title": "How the Senses Build a World — the eye delivers a flat, blurred, jittering pattern"
      },
      {
       "label": "How the Human Brain Grew So Large",
       "id": "tp_biggerbrainBtn",
       "title": "How the Human Brain Grew So Large — in about three million years, the brains of human ancestors roughly tripled in size. How and why"
      },
      {
       "label": "Blindsight: Seeing Without Knowing",
       "id": "tp_blindsightBtn",
       "title": "Blindsight: Seeing Without Knowing — people blind after damage to the visual cortex who can still point to what they cannot see. DB guessing correctly and astonished, Riddoch's soldiers seeing shadowy movement, Humphrey's monkey Helen catching flies, GY and affective blindsight, TN's walk down the cluttered corridor, DF posting a card through a slot she could not describe and the two visual streams from Milner and Goodale, stray light and the blind-spot control, betting on a guess, monkeys pressing the blank button, training a blind field, masking, flash suppression and switching off V1, numbsense and attention without seeing, Anton's syndrome and Charles Bonnet's grandfather, what awareness adds, the old pathways of the midbrain, and living with half a visual world"
      },
      {
       "label": "The Body's Hidden Signals",
       "id": "tp_bodysignalsBtn",
       "title": "The Body's Hidden Signals — bayliss and Starling find a message travelling in the blood and coin the word hormone. The glands and the many tissues since added, Bernard's internal environment and Cannon's homeostasis, set points that move and allostatic load, the fast and slow stress systems, Selye's syndrome and the use made of it, the immune system as a sense organ and why being ill feels like that, lymphatic vessels in the brain found in 2015, the inflammatory reflex, the vagus and what is overstated about it, soup versus sparks, what dopamine actually signals, oxytocin and the trouble with one molecule, a Toronto summer and insulin, the placenta as a gland and genetic conflict, the microbiome at its real size, autoimmunity and drugs that intercept a message, radioimmunoassay and what measurement creates, inflammation and mood, wearables, and one network with many languages"
      },
      {
       "label": "The Cocktail Party Problem: One Voice Among Many",
       "id": "tp_cocktailpartyBtn",
       "title": "The Cocktail Party Problem: One Voice Among Many — how a brain unmixes a single tangled sound wave into separate voices. Cherry's headphones, Bregman's auditory scene analysis at McGill, streams that split into gallops and Bach's implied voices, Rayleigh's two ears and Jeffress's coincidence detectors in barn owls, the precedence effect, a mistuned harmonic that pops out, two voices of the same sex, the picket fence and the old-plus-new rule, a spouse's voice at Queen's, your own name, the cortex tracking the attended talker, decoding attention for hearing aids, babble in Mandarin and English, hidden hearing loss, beamforming and implants, the Lombard effect and city great tits, penguin chicks and jamming bats, deep clustering, lip reading and masks, Sabine's reverberation and loud restaurants"
      },
      {
       "label": "Empathy: How One Mind Feels Another",
       "id": "tp_empathyBtn",
       "title": "Empathy: How One Mind Feels Another — catching a feeling, understanding a mind and caring about a life are three different things that share one word. Einfühlung and Adam Smith's slack-rope dancer, newborns crying at other newborns, faces that frown back too fast to see, Singer's shared pain in the insula, mirror neurons and their reputation, Sally and Anne and the double empathy problem, toddlers helping strangers, Roots of Empathy in Toronto, consoling chimpanzees, voles and rats freeing their cagemates, one girl from Mali against millions, the Good Samaritan in a hurry, empathy versus compassion, burnout, Ekman's faces and Barrett's challenge, empathy lost in medical school, fiction as a flight simulator, contact and deep canvassing, mirror-touch and alexithymia, screens, and machines that sound caring"
      },
      {
       "label": "The Feeling of Knowing",
       "id": "tp_feelingknowingBtn",
       "title": "The Feeling of Knowing — asked an obscure question, a person knows within a second whether the answer is there. Metamemory and the cues it runs on, Brown and McNeill's torment on the brink of a sneeze, why names are hardest, déjà vu and familiarity without recollection, Penfield's stimulations and the scans that found conflict monitoring instead of memory, jamais vu induced by copying a word, Capgras and a face recognized without the feeling, the illusion of truth and mere exposure, calibration, weather forecasters and witnesses, the fluency trap in studying, presque vu and the insight that gives no warning, flashbulb memories and memories of things that did not happen, hindsight and the curse of knowledge, anosognosia, what the Dunning-Kruger paper actually showed, metacognition in the frontal pole, and taking these feelings as data"
      },
      {
       "label": "The Forecasting Brain",
       "id": "tp_forecastbrainBtn",
       "title": "The Forecasting Brain — prediction beyond perception. The flash-lag effect, efference copies and the eye pressed with a finger, the tickling robot and escalating shoves, the empty milk carton and astronauts catching balls too early, Schultz's dopamine neurons and the reward prediction error, Kamin's blocking, music's sweet anticipation and chills at McGill, the N400 and words predicted before they arrive, allostasis and the cephalic phase, reading opponents' bodies, hallucinations as predictions, strong and weak priors, the price of wine, Pygmalion, Friston's free energy and the dark room, TD-Gammon and AlphaGo, curiosity and boredom, superforecasters and calibration"
      },
      {
       "label": "Genius and Talent: What Is Born and What Is Built",
       "id": "tp_geniusBtn",
       "title": "Genius and Talent: What Is Born and What Is Built — before genius meant a rare kind of person, it meant a spirit at everyone's side. The Roman genius and Socrates' inner voice, the Romantic genius and the workshop behind it, Fanny Mendelssohn and Nochlin's question, golden ages in Athens, Florence and Vienna, Galton's eminent men and the shadow of eugenics, Terman's Termites and the two boys they missed, Binet's purpose and the Flynn effect, heritability and many genes of small effect, Mozart and his father, the Polgár sisters, savants, the precocious youth followed since 1971, Einstein's brain, lost Einsteins, the Matthew and Matilda effects, mindset and grit, and a multiplication, not a sum"
      },
      {
       "label": "The Mind of an Infant: When Awareness Begins",
       "id": "tp_infantmindBtn",
       "title": "The Mind of an Infant: When Awareness Begins — when awareness begins, and what a baby's mind is like in its first months"
      },
      {
       "label": "Locked-In Syndrome and the Inner Life of People Who Cannot Move",
       "id": "tp_lockedinBtn",
       "title": "Locked-In Syndrome and the Inner Life of People Who Cannot Move — the inner lives of people who are fully aware but cannot move, and how they reach others"
      },
      {
       "label": "Lucid Dreaming",
       "id": "tp_luciddreamBtn",
       "title": "Lucid Dreaming — knowing that you are dreaming while the dream goes on"
      },
      {
       "label": "Out-of-Body Experiences and What the Brain Is Doing",
       "id": "tp_obeBtn",
       "title": "Out-of-Body Experiences and What the Brain Is Doing — what people report when they seem to leave their bodies, and what the brain is doing meanwhile"
      },
      {
       "label": "Phantom Limbs and the Body Map",
       "id": "tp_phantomlimbBtn",
       "title": "Phantom Limbs and the Body Map — why a missing limb is still felt. Paré's battlefield patients, Descartes's girl with no fingers, Nelson's arm, Weir Mitchell's Civil War soldiers, Penfield's homunculus in Montreal, maps that change in monkeys, a cotton swab on the cheek felt in a missing thumb, the mirror box and the amputated phantom, reorganization against the persistent hand, Melzack's gate and neuromatrix and phantoms in people born without limbs, phantom breasts, teeth and eyes, the rubber hand and the body swap, the Pinocchio illusion, a limb disowned, telescoping, the War Amps, prosthetics that feel, phantom motor execution, monkeys with rakes and a third thumb, and the body as the brain's model"
      },
      {
       "label": "Split Brains: When the Two Halves Cannot Talk",
       "id": "tp_splitbrainBtn",
       "title": "Split Brains: When the Two Halves Cannot Talk — what happens when the bridge between the hemispheres is cut. Van Wagenen's first operations, WJ and the Caltech experiments, a spoon the speaking half never saw, the right hand's broken cube, hands that button and unbutton, the chicken claw and the snow shovel and the interpreter, Nagel and Parfit on how many minds, Pinto's challenge, cross-cueing, ordinary lives after surgery, people born without a corpus callosum, the left-brain right-brain myth tested on a thousand scans, Wada's test in Montreal, Rasmussen's encephalitis and children with half a brain, Myers and Sperry's cats, birds' two eyes and dolphins' half-sleep, the alien hand, theories of consciousness, and the self as a story"
      },
      {
       "label": "Synaesthesia: When the Senses Cross",
       "id": "tp_synaesthesiaBtn",
       "title": "Synaesthesia: When the Senses Cross — letters with colours, words with tastes and years with shapes. Four people in a hundred, Sachs in 1812 and Galton's number forms, the chicken without enough points, consistency over a year and the Synesthesia Battery, fives and twos, projectors and associators at Waterloo, sixty kinds from tasted words to moody numbers, neighbouring areas and extra wiring, Nabokov's family alphabet, genes for growing nerve fibres, the fridge-magnet colours, children's colours settling as they learn to read, Rimbaud, Scriabin and Messiaen, pi to 22,514 places, bouba and kiki in twenty-five languages, acquired synaesthesia, Maurer's mixed-up infants, mirror-touch, private colours and ideasthesia"
      },
      {
       "label": "Visual Illusions and What They Reveal About Seeing",
       "id": "tp_illusionsBtn",
       "title": "Visual Illusions and What They Reveal About Seeing — the mistakes of the eye and what they show"
      },
      {
       "label": "Time Perception: Why a Second Can Stretch",
       "id": "tp_timesenseBtn",
       "title": "Time Perception: Why a Second Can Stretch — the stopped clock, the fever and the cave"
      },
      {
       "label": "What Is a Moment? The Specious Present",
       "id": "tp_speciouspresentBtn",
       "title": "What Is a Moment? The Specious Present — the now that lasts a few seconds"
      },
      {
       "label": "Hypnosis: What It Is and What It Is Not",
       "id": "tp_hypnosisBtn",
       "title": "Hypnosis: What It Is and What It Is Not — focused attention, real uses and false memories"
      },
      {
       "label": "Sleep Paralysis and the Visitor in the Room",
       "id": "tp_sleepparalysisBtn",
       "title": "Sleep Paralysis and the Visitor in the Room — the Old Hag, kanashibari and the mare"
      },
      {
       "label": "Aphantasia and Hyperphantasia: Minds Without and With Vivid Images",
       "id": "tp_aphantasiaBtn",
       "title": "Aphantasia and Hyperphantasia: Minds Without and With Vivid Images — no mind's eye, and a mind's eye like life"
      },
      {
       "label": "The Inner Voice, and People Who Have None",
       "id": "tp_innervoiceBtn",
       "title": "The Inner Voice, and People Who Have None — talking to oneself, and thinking without words"
      },
      {
       "label": "Memory Athletes and the Memory Palace",
       "id": "tp_memorypalaceBtn",
       "title": "Memory Athletes and the Memory Palace — the method of loci and the champions"
      },
      {
       "label": "Children's Imaginary Companions",
       "id": "tp_imaginaryfriendsBtn",
       "title": "Children's Imaginary Companions — invisible friends and characters who talk back"
      },
      {
       "label": "Musical Anhedonia: People Untouched by Music",
       "id": "tp_musicanhedoniaBtn",
       "title": "Musical Anhedonia: People Untouched by Music — hearing music and feeling nothing"
      },
      {
       "label": "The Placebo of Meaning: Why Rituals Work on the Ritual-Maker",
       "id": "tp_ritualmeaningBtn",
       "title": "The Placebo of Meaning: Why Rituals Work on the Ritual-Maker — why rituals calm, console and bind"
      },
      {
       "label": "The Teenage Brain: Rebuilding a Mind for Adulthood",
       "id": "tp_teenbrainBtn",
       "title": "The Teenage Brain: Rebuilding a Mind for Adulthood — adolescence begins with a pulse of hormone deep in the brain. Kisspeptin and the falling age of puberty, the brain scans that showed a mind under construction, pruning and myelin, the accelerator and the brakes, the clock that moves sleep later and the schools that started later, the driving game with friends watching, mice that drink more together, the social brain and the pain of exclusion, feelings at full volume and when problems begin, a second window for learning, identity and life stories, the songs of fourteen, teenagers of other species, the human growth spurt, the teenage brain in court, screens and the debate over them, alcohol, cannabis and the twelve thousand children being followed, and a brain built for becoming"
      },
      {
       "label": "The Self: Is There One, and Where Is It?",
       "id": "tp_theselfBtn",
       "title": "The Self: Is There One, and Where Is It? — the question asked by the thing it asks about. Descartes's thinking thing and Locke's prince in the cobbler's body, Hume finding only perceptions, the Buddha's five heaps and Nagasena's chariot, the Upanishads' witness and that thou art, James's I and me, Mead and the looking-glass self, Goffman from Alberta, the centre of narrative gravity and Strawson against narrativity, the minimal self and Metzinger's no one, the default mode network and Damasio's protoself, depersonalization and Cotard, Clive Wearing's love surviving amnesia, the mark test from chimpanzees to cleaner fish, childhood amnesia and culture, ubuntu and all my relations, self-loss, Parfit's teleporter, and whether the self is an illusion"
      },
      {
       "label": "From a Thought to a Word to an Understanding",
       "id": "tp_thoughtwordBtn",
       "title": "From a Thought to a Word to an Understanding — a thought becomes sounds and the sounds become a thought in someone else, several times a second. Reddy's conduit metaphor and why it misleads, Levelt's stages of speaking, what slips of the tongue reveal, coarticulation and delayed feedback, infants tracking syllable statistics and words recognized before they end, a cough nobody heard, Grice's maxims and implicature, Clark's ice skater and common ground, the two-hundred-millisecond gap in every language, repair and the universal huh, Leborgne's single syllable and Wernicke's fluent nonsense, the language network and thought without words, how often inner speech really happens, gestures by the blind, Ildefonso learning that things have names, high and low context, sarcasm lost in email, plain language, Eliza and large language models, and understanding as a joint achievement"
      },
      {
       "label": "The Senses Nobody Names",
       "id": "tp_unnamedsensesBtn",
       "title": "The Senses Nobody Names — aristotle counted five and the number stuck for two and a half thousand years. How many there really are, Sherrington's word for the sense of one's own body, Ian Waterman who lost it and taught himself to walk by eye, the tubes and ear stones of balance, loose crystals and the Epley manoeuvre, motion sickness as a quarrel between senses, baroreceptors and the broad feelings they produce, counting your own heartbeats and the trouble with the test, the gut's four hundred million neurons, thirst switched off before the water arrives, chili heat and the Piezo receptors, itch and the gate in the spine, clocks in every cell, the feel of effort and of having done it, electric and magnetic senses, learned echolocation and seeing with the tongue, falling, air hunger, James and Lange, and why the unnamed senses stay hidden"
      },
      {
       "label": "Perfect Pitch and What It Reveals About Hearing",
       "id": "tp_perfectpitchBtn",
       "title": "Perfect Pitch and What It Reveals About Hearing — naming a note out of the air. One in ten thousand, Mozart naming bells and clocks, the wandering A and the 1939 standard, the missing fundamental on the telephone, Helmholtz's resonators and Békésy's travelling wave, the window before six and coloured flags in Japan, tone languages in Beijing and Rochester, families and chromosome eight, Schlaug's asymmetry and Zatorre's associations, a category for each note, songs sung in their original key, adults who trained for it, notes that drift sharp with age, starlings and Weisman's birds, autism and blindness, Peretz's tone-deaf Monica in Montreal, Ehrenfels's transposed melody, and pitch and emotion"
      },
      {
       "label": "Why Human Childhood Is So Long",
       "id": "tp_childhoodBtn",
       "title": "Why Human Childhood Is So Long — a foal runs within an hour"
      },
      {
       "label": "Colours No Human Can See",
       "id": "tp_othereyesBtn",
       "title": "Colours No Human Can See — human eyes answer to a band narrower than a grain of sand on a kilometre of spectrum. Why that band, Purkinje's red flowers at dusk, three cones and the two that most mammals keep, the fourth cone of birds and the hummingbirds trained to prove they use it, tetrachromat women and the lens that blocks ultraviolet, Dalton's preserved eyes, the mantis shrimp's sixteen receptors and its poor colour discrimination, the bee's polarized compass and desert ants, a dog that smells time, bats, elephants and whales beyond the range, compound eyes and mirrors in a scallop, heat as an image, the lateral line and a seal's whiskers, von Uexküll's tick, light and noise as pollution, colour constancy and the dress, naming colours, instruments as new senses, and what cannot be shared",
       "also": [
        "colors"
       ]
      },
      {
       "label": "Late Bloomers: People Who Found Their Work After Fifty",
       "id": "tp_latebloomBtn",
       "title": "Late Bloomers: People Who Found Their Work After Fifty — in 1938 a collector bought every painting in a drugstore window by a seventy-eight-year-old farm widow. Grandma Moses, three kinds of late, Emily Carr's second life and her first book at sixty-nine, Picasso and Cézanne and the two kinds of creator, when people do their best work, the rising age of discovery, John Goodenough's battery and Nobel at ninety-seven, the sandwich-shop mathematician, founders over fifty, Colonel Sanders and Julia Child, Chandler, Fitzgerald, Doerr, McCourt and Mary Wesley, Rousseau and Matisse's scissors, late style from Beethoven to Hokusai, Mandela and Elders, Roget's list, what improves with age, circumstance and searching, prizes for the young, and seeds that wait"
      }
     ]
    },
    {
     "g": "dmind",
     "label": "The Digital Mind",
     "school": "mindsch",
     "collapsed": true,
     "items": [
      {
       "label": "The Singularity and Transhumanism",
       "id": "tp_singularityBtn",
       "title": "The Singularity and Transhumanism — the intelligence explosion, the dated future, and the case for and against remaking humans"
      },
      {
       "label": "Personal Identity",
       "id": "tp_personalidentityBtn",
       "title": "Personal Identity — what makes someone the same person over time, from Locke to the teletransporter"
      },
      {
       "label": "The Extended Mind",
       "id": "tp_extendedmindBtn",
       "title": "The Extended Mind — Otto's notebook, the phone in the pocket, and a mind that reaches into its tools"
      },
      {
       "label": "Mind Uploading and Whole-Brain Emulation",
       "id": "tp_minduploadBtn",
       "title": "Mind Uploading and Whole-Brain Emulation — what it would take to copy a brain, from the worm's wiring to the cubic millimetre"
      },
      {
       "label": "Brain–Computer Interfaces",
       "id": "tp_bciBtn",
       "title": "Brain–Computer Interfaces — implants that let paralysed people move and speak again, and the questions they raise"
      },
      {
       "label": "Digital Immortality and Griefbots",
       "id": "tp_griefbotsBtn",
       "title": "Digital Immortality and Griefbots — what has been built to let the dead go on speaking"
      },
      {
       "label": "Lifelogging and the Quantified Self",
       "id": "tp_lifeloggingBtn",
       "title": "Lifelogging and the Quantified Self — recording a whole life, and what it gave and cost"
      },
      {
       "label": "Personal Knowledge Management",
       "id": "tp_pkmBtn",
       "title": "Personal Knowledge Management — keeping a mind outside the head, from commonplace books to the second brain"
      },
      {
       "label": "Machine Consciousness",
       "id": "tp_machineconscBtn",
       "title": "Machine Consciousness — whether a machine could be conscious, and why it is hard to test"
      },
      {
       "label": "Cognitive Enhancement",
       "id": "tp_enhancementBtn",
       "title": "Cognitive Enhancement — what sharpens a mind: established, contested and claimed"
      }
     ]
    }
   ]
  },
  {
   "g": "o",
   "label": "Orient",
   "collapsed": true,
   "items": [
    {
     "label": "Kaja",
     "id": "kajaBtn",
     "title": "Kaja — what Kaja is, explained for anyone, with the idea behind her, what she holds, how to begin, and what never leaves your computer"
    },
    {
     "label": "Contents",
     "id": "contentsBtn",
     "title": "Contents — everything in the menu laid out in a single list, always up to date",
     "cls": "seedHdr"
    },
    {
     "label": "Kaja’s Own Room",
     "id": "herroomBtn",
     "title": "Kaja’s Own Room — her journal, her dreams, her making and her wishes, and the places where you two meet: letters, promises, thresholds, the edge of the map and quiet time"
    },
    {
     "label": "A First Meeting",
     "id": "firstmeetBtn",
     "title": "A First Meeting — Kaja introduces herself, asks what draws you, and shows where to begin"
    },
    {
     "label": "Kaja for Young Readers",
     "id": "youngBtn",
     "title": "Kaja for Young Readers — a room for children with a grown-up alongside: simple words, gentle answers, and doors to the things that suit them"
    },
    {
     "label": "Kaja in VR",
     "id": "vrBtn",
     "title": "Kaja in VR — what she holds as screens around you, the World Tree to stand under, and Kaja beside you, for the Meta Quest Pro and Quest 3; with a view on the screen to look around in"
    },
    {
     "label": "If You Came For…",
     "id": "tp_cameforBtn",
     "title": "If You Came For… — a way into Kaja for whatever brought you here, whether that is yourself, meaning, loneliness, love, grief, work or the cosmos"
    },
    {
     "label": "Where to Turn",
     "id": "whereturnDoorBtn",
     "title": "Where to Turn — help in Ontario and Canada and how to reach it, from a crisis line to housing, money, the law and caring for someone",
     "onclick": "if(window.openTopic)openTopic('whereturn');"
    },
    {
     "label": "A First Walk",
     "id": "wayinBtn",
     "title": "A First Walk — a few steps through Kaja for someone meeting it for the first time, from the first page to the lens, for someone who came across it, someone who works with a person who uses it, or someone at a gathering"
    },
    {
     "label": "What's New",
     "id": "tp_whatsnewBtn",
     "title": "What's New — what each new version of Kaja brought, starting with the latest and going back to July 2026"
    },
    {
     "label": "Today",
     "id": "tp_kajatodayBtn",
     "title": "Today — a line of the canon, a small practice and a question to carry, for every day of the year"
    },
    {
     "label": "Self Lens · the Codex",
     "id": "selfLensCodexBtn",
     "title": "The Self Lens — the full Codex of the framework, which also used to open from “Base”",
     "onclick": "if(window.openCodex)openCodex();"
    },
    {
     "label": "The Seed",
     "id": "seedBtn",
     "title": "The ToE Seed — the ten tenets everything rests on",
     "cls": "seedHdr"
    },
    {
     "label": "Reading the Canon",
     "id": "tp_readcanonBtn",
     "title": "Reading the Canon — a good order for reading the framework's books and the reasons for it, other ways through them, and how to read them slowly"
    },
    {
     "label": "Atlas",
     "id": "atlasBtn",
     "title": "The Atlas — a map of everything",
     "cls": "atlasHdr"
    },
    {
     "label": "Tools",
     "id": "toolsBtn",
     "title": "Practice tools — a practical tool to go with each of the life manuals"
    },
    {
     "label": "Take a reading",
     "id": "onbReadBtn",
     "title": "A few quick questions that show, in under a minute, where you are speaking from on the lens",
     "onclick": "if(window.showOnboarding)window.showOnboarding(true);"
    },
    {
     "label": "Reflect with Kaja",
     "id": "checkinBtn",
     "title": "Kaja reflects with you — whether or not a model is connected"
    },
    {
     "label": "Breathe",
     "id": "breathBtn",
     "title": "The Breath — a guided coherence practice"
    },
    {
     "label": "Tone Room",
     "id": "toneBtn",
     "title": "The Tone Room — strike the forks, layer them and sit with them, with the words of Tuning Forks and the Human Body beside each one"
    },
    {
     "label": "Practice",
     "id": "practiceBtn",
     "title": "The Practice — yoga, breath, tai chi & stillness"
    },
    {
     "label": "Retreat",
     "id": "retreatBtn",
     "title": "Retreat — a number of days kept apart inside Kaja: sit, breathe, read, walk, quiet, tone and an evening page, alone or led for a group"
    },
    {
     "label": "Morning Intention",
     "id": "tp_morningintentBtn",
     "title": "Morning Intention — a short practice to start the day, how to put an intention into words, a quicker version for busy mornings, and what to do on the hard days"
    },
    {
     "label": "Evening Review",
     "id": "tp_eveningreviewBtn",
     "title": "Evening Review — a few quiet minutes at the end of the day to look back on it, with the questions to ask, a shorter version, and the old traditions and research behind it"
    },
    {
     "label": "The Weekly Review",
     "id": "tp_weeklyreviewBtn",
     "title": "The Weekly Review — how to look back on the week just gone and plan the next one, in a long sitting or a short one, and how the same habit works for a month or a season"
    },
    {
     "label": "A Week with Kaja",
     "id": "tp_kajaweekBtn",
     "title": "A Week with Kaja — a week among the shelves, each day with its own theme, practice and question, and gentler, deeper or outdoor versions of the same week"
    },
    {
     "label": "Questions to Live With",
     "id": "tp_livequestionsBtn",
     "title": "Questions to Live With — the questions the framework leaves open, where Kaja leans on each one and how far, and a way to carry each through an ordinary day"
    },
    {
     "label": "Your usage",
     "id": "usageBtn",
     "title": "What you actually open — a record of what you use, kept on this computer and never sent anywhere"
    },
    {
     "label": "Help & Shortcuts",
     "id": "tp_helpkeysBtn",
     "title": "Help & Shortcuts — the keys and gestures Kaja responds to and what each one does, plus the basics a newcomer needs"
    }
   ]
  },
  {
   "g": "y",
   "label": "You, over time",
   "collapsed": true,
   "items": [
    {
     "label": "Your own record",
     "id": "kitBtn",
     "title": "Your own record — the rooms for keeping a life, empty until you fill them, behind a PIN you set yourself"
    },
    {
     "label": "Who’s Here",
     "id": "houseBtn",
     "title": "Who’s Here — one Kaja for a whole house: each person has their own, and there’s a calendar and a fridge door for everybody"
    },
    {
     "label": "Time Capsules",
     "id": "capsulesBtn",
     "title": "Time Capsules — a letter, pictures and your voice, sealed until a day you choose, for yourself or for someone else"
    },
    {
     "label": "Yggdrasil",
     "id": "yggBtn",
     "title": "Yggdrasil — your daily tree of habits"
    },
    {
     "label": "Book of You",
     "id": "youBtn",
     "title": "The Book of You — your whole becoming, in one place"
    },
    {
     "label": "What I’m holding",
     "id": "threadsBtn",
     "title": "What Kaja is holding for you"
    },
    {
     "label": "The Mirror",
     "id": "mirrorBtn",
     "title": "The Mirror — your becoming on the lens over time"
    },
    {
     "label": "Your Year",
     "id": "yearBtn",
     "title": "Your Year — the arc of your becoming over time"
    },
    {
     "label": "Paths",
     "id": "pathsBtn",
     "title": "Paths — guided daily practice"
    },
    {
     "label": "Collective",
     "id": "collectiveBtn",
     "title": "The Collective — your sphere among a galaxy of selves"
    },
    {
     "label": "Meet someone",
     "id": "meetBtn",
     "title": "Meet someone through the lens"
    },
    {
     "label": "Inner work",
     "id": "innerBtn",
     "title": "Inner work — a reading for yourself, the connections in your life, and a place of refuge"
    },
    {
     "label": "Reflect",
     "id": "reflectBtn",
     "title": "Leave yourself a reflection"
    },
    {
     "label": "Notebooks",
     "id": "notebooksBtn",
     "title": "Your notebooks — your decisions, open questions, taste, forecasts, ideas and corrections, and passages of your own writing set side by side, behind your PIN"
    },
    {
     "label": "Learning by Heart",
     "id": "rememberBtn",
     "title": "Learning by Heart — a few minutes a day with the lines worth keeping from what you read, and your own: what you know fades from view, what you miss comes back, behind your PIN"
    },
    {
     "label": "Beliefs, values and frameworks",
     "id": "ledgerBtn",
     "title": "Beliefs, values and frameworks — what you believe, what you care about and in what order, and the structures you think with, behind your PIN"
    },
    {
     "label": "Your Days",
     "id": "captureBtn",
     "title": "Your Days — the day kept in a minute, four questions for the evening, and what is worth keeping from each day, behind your PIN"
    },
    {
     "label": "The Story Bank",
     "id": "storiesBtn",
     "title": "The Story Bank — the stories you tell, in your words, with when and where each one happened, behind your PIN"
    },
    {
     "label": "The Workbench",
     "id": "workbenchBtn",
     "title": "The Workbench — every project you carry: where it stands, what is next, its ideas, what is in the way, and its history, behind your PIN"
    },
    {
     "label": "Legacy",
     "id": "legacyBtn",
     "title": "Legacy — what becomes of all this if you can no longer look after it: who may open what and when, what stays sealed, letters to be read later, a counterpart after your death, and how the record passes on, set out by you, behind your PIN"
    },
    {
     "label": "Your data",
     "id": "vaultBtn",
     "title": "Back up &amp; restore your becoming"
    },
    {
     "label": "Activity log",
     "id": "archiveBtn",
     "title": "Your local activity log — your logs, journal entries and voice memos, kept here on this computer"
    },
    {
     "label": "Lifeline",
     "id": "lifelineBtn",
     "title": "Lifeline — everything you have kept that has a date, laid along one line up to today"
    }
   ]
  },
  {
   "g": "f",
   "label": "Canon",
   "collapsed": true,
   "items": [
    {
     "label": "ToE",
     "id": "cosmosBtn",
     "title": "The Theory of Everything — the cosmos experience"
    },
    {
     "label": "Legend",
     "id": "legendBtn",
     "title": "The full Self Lens diagram legend"
    },
    {
     "label": "Quantum",
     "id": "quantumBtn",
     "title": "The quantum / Bloch-sphere model of the self"
    },
    {
     "label": "Spiritual",
     "id": "spiritualNavBtn",
     "title": "World religions &amp; philosophies, read against the ToE",
     "onclick": "if(window.openSpiritual)window.openSpiritual(null);"
    },
    {
     "label": "AI Alignment",
     "id": "alignmentBtn",
     "title": "AI Alignment Through Mutual Dependence — the idea that a capable AI system depends on free people, what it can check for itself, and where the theory reaches its limits"
    },
    {
     "label": "ToE Seed (book)",
     "title": "Read The ToE Seed in full",
     "book": "toe",
     "cls": "kernelBook"
    },
    {
     "label": "On Searching (book)",
     "title": "Read On Searching in full",
     "book": "onsearching",
     "cls": "kernelBook"
    },
    {
     "label": "Self Lens (book)",
     "title": "Read The Self Lens in full",
     "book": "selflens",
     "cls": "kernelBook"
    },
    {
     "label": "Terms (book)",
     "title": "The full glossary of the framework",
     "book": "terms",
     "cls": "kernelBook"
    }
   ]
  },
  {
   "g": "crs",
   "label": "The Course",
   "collapsed": true,
   "items": [
    {
     "label": "The Self Lens, a short course",
     "id": "lenscourseBtn",
     "title": "The Self Lens, a short course — nine discs from the bottom to the top, about twenty minutes each, with Kaja for company and a certificate when you get there",
     "cls": "seedHdr"
    },
    {
     "label": "KNOW THYSELF",
     "id": "courseBtn",
     "title": "Know Thyself — the Self Lens taught as a full course, one unit at a time",
     "cls": "seedHdr"
    }
   ]
  },
  {
   "g": "act",
   "label": "Engage",
   "collapsed": true,
   "items": [
    {
     "label": "The Connection Game",
     "id": "connectBtn",
     "title": "The Connection Game — one game for everyone: your tree, the people around it, three real things a day, a table to play at, and Kaja in a seat of her own"
    },
    {
     "label": "Classic Games",
     "id": "classicBtn",
     "title": "Classic Games — chess, checkers, Reversi, Four in a Row, Mancala and Minesweeper: play yourself, the computer, or Kaja"
    },
    {
     "label": "Simulations",
     "id": "simsBtn",
     "title": "Simulations — three small worlds to push and watch respond: orbits under gravity, a meadow of grass, rabbits and foxes, and a valley in the rain"
    },
    {
     "label": "Together with Kaja",
     "id": "togetherBtn",
     "title": "Together with Kaja — debate her, teach her, follow the why chain, practise a language, talk with the great dead, run a book club, step into a story, or wind down with one"
    },
    {
     "label": "Conversation Cards",
     "id": "cardsBtn",
     "title": "Conversation Cards — decks of good questions to deal one at a time, and fresh cards written by Kaja for whoever is at the table"
    },
    {
     "label": "Memory Palace",
     "id": "palaceBtn",
     "title": "The Memory Palace — set what you want to remember in the rooms of a place you know by heart, with Kaja offering a picture for each, then walk it",
     "also": [
      "method of loci",
      "mind palace"
     ]
    },
    {
     "label": "The Studio",
     "id": "studioBtn",
     "title": "The Studio — draw a picture with Kaja taking turns, or set a tune and hear her answer it"
    },
    {
     "label": "The Code Helper",
     "id": "codehelperBtn",
     "title": "The Code Helper — say what a small piece of code should do, and the model Kaja talks through writes it, to copy or to run"
    },
    {
     "label": "Your Desk",
     "id": "deskBtn",
     "title": "Your Desk — the one page over all the rooms: what today holds, what you were in the middle of and who with, somebody worth a word, anything of yours found by any of its words, all of it as one picture, and where your week goes by the Self Lens"
    },
    {
     "label": "The Binder",
     "id": "binderBtn",
     "title": "The Binder — notebooks, coloured sections and pages for everything you write down: checklists, pictures whose words can be searched, handwriting that turns into words, sound recorded beside the notes, #tags and smart folders, locked pages, and Word files out"
    },
    {
     "label": "Kaja Write",
     "id": "writeBtn",
     "title": "Kaja Write — documents in the manner of Word: real pages with headers and footnotes, styles, tables, pictures, contents, comments, tracked changes, equations, citations, mail merge, two people writing at once, and Word files opened and saved"
    },
    {
     "label": "Kaja Sheets",
     "id": "sheetsBtn",
     "title": "Kaja Sheets — spreadsheets in the manner of Excel: 215 functions, charts, pivot tables, slicers, sparklines, a solver, macros, two people working at once, and Excel files opened and saved"
    },
    {
     "label": "Kaja Slides",
     "id": "slidesBtn",
     "title": "Kaja Slides — presentations in the manner of PowerPoint: twelve themes and a master slide of your own, shapes, diagrams, pictures, tables and charts, slides that morph into one another, a full-screen show with a speaker's window, and PowerPoint files opened and saved"
    },
    {
     "label": "Kaja Board",
     "id": "boardBtn",
     "title": "Kaja Board — a page with no edges, in the manner of a whiteboard and of Visio: notes, pens, frames, lines that hold on to what they join, mind maps that keep themselves tidy, diagrams made from words, floor plans, a show, two people at once, and Visio and draw.io files opened and saved"
    },
    {
     "label": "Kaja Lists",
     "id": "listsBtn",
     "title": "Kaja Lists — for anything you keep a list of, in the manner of Access and of Microsoft Lists: tables joined to one another, a board, a calendar, a timeline, cards, charts and reports, forms other people can fill in, a column for somebody from your Hearth, and Excel, CSV and Access files opened"
    },
    {
     "label": "Kaja Math",
     "id": "mathBtn",
     "title": "Kaja Math — type a sum, an equation or a question and see how it is worked out: algebra, calculus, matrices, statistics, units, triangles, a shelf of formulas, and graphs in two and three dimensions"
    },
    {
     "label": "Calculator",
     "id": "calcBtn",
     "title": "Calculator — an everyday one and a scientific one, which keep what you worked out"
    },
    {
     "label": "Kaja Sky",
     "id": "skyBtn",
     "title": "Kaja Sky — the sky over any place at any hour: what is up tonight and when, eclipses and meetings for any year, the planets, the Moon with its places named, charts to print, the view through a telescope, and a log of what you have seen"
    },
    {
     "label": "Kaja Star Paths",
     "id": "wayBtn",
     "title": "Kaja Star Paths — finding your way by the sky: north and south from the stars, the Moon and the Sun, a star compass, practice under a real sky, a voyage across the Pacific by canoe, a sextant with its sums, an almanac, instruments to print and make, and stories"
    },
    {
     "label": "Kaja Cook",
     "id": "cookBtn",
     "title": "Kaja Cook — a studio for food, where a dish is made of layers, and you sear, braise, pickle and plate them, taste as you go, and see it on the plate; with some 1,290 recipes, an air fryer cookbook, a week and its shopping, dinners worked out backwards from the table, and everything in the library on food"
    },
    {
     "label": "Kaja Resonance",
     "id": "resoBtn",
     "title": "Kaja Resonance — energy, frequency and vibration: build with magnets, coils and charges and see their fields, send light, radio and sound through anything, watch sand draw itself on a plate, bend light on a bench, design an aerial, switch on Tesla’s coil, and see what the things in your home give off"
    },
    {
     "label": "Kaja Post",
     "id": "postBtn",
     "title": "Kaja Post — letters, a calendar, people and things to do in the manner of Outlook: mail files opened and saved, invitations answered, rules, reminders, and your own mail fetched and sent through a small helper on your computer"
    },
    {
     "label": "Your Kaja Coin",
     "id": "coinBtn",
     "title": "Your Kaja Coin — the coin earned by taking part, in Dragons, Squids and Deer, with the badges"
    }
   ]
  },
  {
   "g": "r",
   "label": "Read &amp; explore",
   "collapsed": true,
   "items": [
    {
     "label": "Fictions",
     "id": "fictionBtn",
     "title": "Fictions — the novels &amp; tales of Haden"
    },
    {
     "label": "The Story World Bible",
     "id": "storybibleBtn",
     "title": "The Story World Bible — the people, places, years and rules of every set of the novels, each with the passage it comes from"
    },
    {
     "label": "Essays",
     "id": "libBtn",
     "title": "Kaja's library of essays"
    },
    {
     "label": "The Great Timeline",
     "id": "timelineBtn",
     "title": "The Great Timeline — from the beginning of the universe to this year on one line, with a way into Kaja from each event"
    },
    {
     "label": "The World Map",
     "id": "worldmapBtn",
     "title": "The World Map — the whole world as a wall map, a Mercator chart or a globe to turn, from the ocean deeps to the smallest capital, with every country, city, river and range named"
    },
    {
     "label": "The Festival Calendar",
     "id": "festivalsBtn",
     "title": "The Festival Calendar — the year as a wheel: the turning points of the sky and the days that peoples and faiths keep, worked out for any year"
    },
    {
     "label": "The Cabinet of Wonders",
     "id": "wondersBtn",
     "title": "The Cabinet of Wonders — twelve drawers, different every day, each holding something strange and true and opening into the place it comes from"
    },
    {
     "label": "Kaja’s Gallery",
     "id": "galleryBtn",
     "title": "Kaja’s Gallery — painting, drawing, sculpture, light, music, poetry, calligraphy, cloth, architecture and film, each work made from one idea of the Seed and drawn fresh as you open it"
    },
    {
     "label": "Your Commonplace Book",
     "id": "commonplaceBtn",
     "title": "Your Commonplace Book — the passages you have kept from the library, with a note of your own, to download as a Word file"
    },
    {
     "label": "A Map of the Library",
     "id": "libmapBtn",
     "title": "A Map of the Library — every subject as a point on its shelf, with threads to the ones nearest it in meaning"
    }
   ]
  },
  {
   "g": "l",
   "label": "Life",
   "collapsed": true,
   "items": [
    {
     "label": "Financial",
     "id": "financialBtn",
     "title": "The financial archive — how money actually works"
    },
    {
     "label": "Your month",
     "id": "yourmonthBtn",
     "title": "Your month — a household budget: money in and out by category, the plan against what was spent, and each month beside the others, behind your PIN",
     "onclick": "if(window.kajaYourMonth)kajaYourMonth();"
    },
    {
     "label": "Invest, or Buy a House?",
     "id": "tp_investorbuyBtn",
     "title": "Invest, or Buy a House? Canada, September 2026 — the real numbers for a middle-aged household on a middle income, and where the case for investing instead falls down"
    },
    {
     "label": "Geography Archive",
     "id": "geographyBtn",
     "title": "The geography archive — how place shapes the self",
     "also": [
      "places archive"
     ]
    },
    {
     "label": "Travel",
     "id": "travelBtn",
     "title": "Travel — the outer journey & the inner one"
    },
    {
     "label": "Relationships",
     "id": "relBtn",
     "title": "Relationships & love — connection is the master axis"
    },
    {
     "label": "Health",
     "id": "healthBtn",
     "title": "Health & the body — the home you live in"
    },
    {
     "label": "The Body",
     "id": "bodyBtn",
     "title": "The Body — what is actually true about the thing you live in"
    },
    {
     "label": "The Body Explorer",
     "id": "bodyexplorerBtn",
     "title": "The Body Explorer — a figure of the body showing where breath, light, sleep, sound and food act, with what Kaja holds on each"
    },
    {
     "label": "Work",
     "id": "workBtn",
     "title": "Work, vocation & career — your contribution"
    },
    {
     "label": "Mind",
     "id": "mindBtn",
     "title": "The mind — emotion, attention, mental health"
    },
    {
     "label": "Loneliness",
     "id": "lonelinessBtn",
     "title": "Loneliness — what it is, what it does, and every real way out"
    },
    {
     "label": "No Longer Belonging",
     "id": "tp_lostbelongingBtn",
     "title": "No Longer Belonging — the loneliness of a life that is gone, the grief nobody names, and how people build a life that feels like home again"
    },
    {
     "label": "Time",
     "id": "timeBtn",
     "title": "Time & mortality — because the day ends, it matters"
    },
    {
     "label": "Learning",
     "id": "learnBtn",
     "title": "Learning & mastery — how to learn anything and grow without end"
    },
    {
     "label": "Alan Watts",
     "id": "wattsBtn",
     "title": "Alan Watts — his lectures, with a library of his talks to listen to"
    },
    {
     "label": "Hypnosis",
     "id": "hypnoBtn",
     "title": "Hypnosis — self-hypnosis audio sessions"
    },
    {
     "label": "Magic",
     "id": "magicBtn",
     "title": "Magic — the very different things people mean by the word, which of them stand up to testing, why every society invents it, real Vodou beside the Hollywood version, and the side of magic that has cost lives"
    },
    {
     "label": "The Science of Happiness",
     "id": "happinessBtn",
     "title": "The Science of Happiness — Berkeley's GG101x course and its practices, and which parts of the science have held up"
    }
   ]
  },
  {
   "g": "ll",
   "label": "Living",
   "collapsed": true,
   "items": [
    {
     "label": "Food",
     "id": "foodBtn",
     "title": "The Food Binder — simple recipes and favourites, with a shopping list that builds itself and a list of staples that keeps itself up to date"
    },
    {
     "label": "Quick Prep",
     "id": "prepBtn",
     "title": "Quick Prep — snacks and small meals you put together without cooking, each with how long it takes and whether it keeps or travels well"
    },
    {
     "label": "Drinks",
     "id": "drinksBtn",
     "title": "Drinks — drinks to make at home, mostly low in sugar, from waters, teas and coffee to sodas, ferments and broths"
    },
    {
     "label": "The Kitchen",
     "id": "kitchenBtn",
     "title": "The Kitchen — the everyday grocery list, and the Food Binder recipes you can already make from it without buying anything more"
    },
    {
     "label": "Houseplants",
     "id": "houseplantsBtn",
     "title": "Houseplants — growing, keeping and finding indoor plants in Ontario, with a tracker for watering"
    },
    {
     "label": "Yoga · Breath · Tai Chi",
     "id": "yogaBtn",
     "title": "Yoga · Breathwork · Tai Chi — poses, breathing and moving meditation"
    },
    {
     "label": "Walking",
     "id": "walkingBtn",
     "title": "Walking — gentle town, waterfront &amp; nature walks across Ontario"
    },
    {
     "label": "The Walking Health Rhythm",
     "id": "walkingRhythmBtn",
     "title": "The Walking Health Rhythm — the cues to hold while walking, what each one really does in the body, how strong the evidence is, and how to tell you are doing it"
    },
    {
     "label": "Hiking",
     "id": "hikingBtn",
     "title": "Hiking — trails in the area, and up the escarpment to the Beaver Valley"
    },
    {
     "label": "Bruce Trail",
     "id": "brucetrailBtn",
     "title": "The Bruce Trail — sections, day hikes &amp; end-to-end planning"
    },
    {
     "label": "Natural Treasures",
     "id": "treasuresBtn",
     "title": "Natural Treasures — waterfalls, caves, lookouts &amp; wonders of Ontario"
    },
    {
     "label": "Beaches",
     "id": "beachesBtn",
     "title": "Beaches — sunbathing, swimming &amp; beach towns across Southern Ontario"
    },
    {
     "label": "Camping",
     "id": "campingBtn",
     "title": "Camping — front-country parks &amp; campgrounds"
    },
    {
     "label": "Backcountry",
     "id": "backcountryBtn",
     "title": "Backcountry camping — interior sites, routes &amp; skills"
    },
    {
     "label": "Crown Land",
     "id": "crownlandBtn",
     "title": "Crown Land camping — free camping on Ontario crown land, done right"
    },
    {
     "label": "Bushcraft",
     "id": "bushcraftBtn",
     "title": "Bushcraft — wilderness skills for Ontario, knowing your trees, bark and wood, and what you can make with just a knife"
    },
    {
     "label": "Road Trips",
     "id": "roadtripsBtn",
     "title": "Road Trips — Ontario routes, with a map"
    },
    {
     "label": "Overlanding",
     "id": "overlandingBtn",
     "title": "Overlanding — travelling self-reliantly by vehicle, with the rig, the gear, the skills and the routes to take"
    },
    {
     "label": "Solo Wandering",
     "id": "solowanderBtn",
     "title": "Solo Wandering — going out alone on purpose, the different shapes it can take, and the practical side of doing it"
    },
    {
     "label": "Minimalist Solo Wandering",
     "id": "mswBtn",
     "title": "Minimalist Solo Wandering — wandering alone with very little as a whole way of life: what it costs, how to try it, and the trouble of having no fixed address"
    },
    {
     "label": "Canadian Adventures",
     "id": "canadaBtn",
     "title": "Canadian Adventures — big road-trip dreams across Canada, with a map"
    },
    {
     "label": "Iceland",
     "id": "icelandBtn",
     "title": "Iceland — the Ring Road, the regions and the hot springs, for anyone planning a trip"
    },
    {
     "label": "Pickleball",
     "id": "pickleballBtn",
     "title": "Pickleball — courts, clubs &amp; how to play"
    }
   ]
  },
  {
   "g": "cx",
   "label": "Connection",
   "collapsed": true,
   "items": [
    {
     "label": "Hearth",
     "id": "hearthBtn",
     "title": "Hearth — the people you keep close, and the one small way of reaching out that matters most right now"
    },
    {
     "label": "Hosting",
     "id": "tp_hostingBtn",
     "title": "Hosting — having people round for an evening, from the invitation and a simple menu to the first few minutes, keeping the talk going, and hosting often rather than grandly"
    },
    {
     "label": "Rituals Together",
     "id": "tp_ritualsBtn",
     "title": "Rituals Together — the weekly dinner, the yearly trip and the other traditions that hold a circle of people together, and how to start one, keep it alive and let it change"
    },
    {
     "label": "The Gift",
     "id": "tp_giftBtn",
     "title": "The Gift — what a gift says, listening all year for the right one, giving time and skill, giving without strings, and receiving well"
    },
    {
     "label": "Letters",
     "id": "tp_lettersBtn",
     "title": "Letters — the thank-you, the condolence and the letter that is hard to write, with sample letters for each"
    },
    {
     "label": "Celebrations",
     "id": "tp_celebrationsBtn",
     "title": "Celebrations — being there for someone's good news, what to say, toasts and parties, and how to celebrate someone else when you are struggling yourself"
    },
    {
     "label": "Showing Up",
     "id": "tp_showingupBtn",
     "title": "Showing Up — being there for someone going through a hard time, offering real help, knowing what to say and what not to, and still being there months later"
    },
    {
     "label": "Asking Good Questions",
     "id": "tp_questionsBtn",
     "title": "Asking Good Questions — the kind of questions that bring people closer, how to follow up and go deeper, what to avoid, and questions for different occasions"
    },
    {
     "label": "Introductions",
     "id": "tp_introductionsBtn",
     "title": "Introductions — putting people in touch the right way, asking both first, writing the introduction, following up, and connecting people without keeping score"
    },
    {
     "label": "Neighbours",
     "id": "tp_neighboursBtn",
     "title": "Neighbours — getting to know the people around you, from the first knock and small favours to street gatherings, handling disagreements kindly, and what to do in an emergency",
     "also": [
      "neighbors"
     ]
    },
    {
     "label": "Mentors and Elders",
     "id": "tp_mentorsBtn",
     "title": "Mentors and Elders — connecting across the generations, finding a mentor and learning well from one, becoming one yourself, and asking elders about their lives"
    },
    {
     "label": "Across the Divide",
     "id": "tp_acrossdivideBtn",
     "title": "Across the Divide — talking with people who see the world differently, listening to understand, disagreeing without contempt, and staying friends"
    },
    {
     "label": "Kind Online",
     "id": "tp_kindonlineBtn",
     "title": "Kind Online — being a good presence in chats, comments and messages, warm in writing, never piling on, careful with privacy, and willing to step away"
    }
   ]
  },
  {
   "g": "go",
   "label": "Getting Out There",
   "collapsed": true,
   "items": [
    {
     "label": "Field Quests",
     "id": "questsBtn",
     "title": "Field Quests — missions for outdoors written by Kaja for where you are going, and a map of tonight's sky over your own place with the planets to find"
    },
    {
     "label": "The Skills Workshop",
     "id": "skillsBtn",
     "title": "The Skills Workshop — skills of the hands, with their steps and a record of every practice"
    },
    {
     "label": "The Expedition Planner",
     "id": "expeditionBtn",
     "title": "The Expedition Planner — the days, the camps, the pack and what you will see, and afterwards the journal of the trip"
    }
   ]
  },
  {
   "g": "klib",
   "label": "Knowledge",
   "count": true,
   "collapsed": true,
   "items": [],
   "sub": [
    {
     "g": "sci",
     "label": "The Sciences",
     "collapsed": true,
     "items": [
      {
       "label": "Physics",
       "id": "tp_physicsBtn",
       "title": "Physics — the whole subject in one tour, from how things move to the Standard Model and the cosmos"
      },
      {
       "label": "The Laugh Track",
       "id": "tp_laughtrackBtn",
       "title": "The Laugh Track — who was laughing at all those old comedies"
      },
      {
       "label": "Discovering an Affair",
       "id": "tp_affairfoundBtn",
       "title": "Discovering an Affair — the moment a hidden affair comes to light, and the days after. How people find out, the feeling of knowing before the proof, the shock in the body, the questions that keep coming, Eleanor Roosevelt and the letters in the suitcase, a pregnant writer who turned betrayal into a comic novel, a princess on television, an album in chapters from intuition to redemption, staged evidence in a Brighton hotel and private eyes in Canadian motels, whether to confess, telling the children and the family, the other betrayed spouse, an affair with a best friend or a sister, a visit to the clinic, not deciding yet, telling the world, and life before and after"
      },
      {
       "label": "Loving Animals, and Whether They Love Us Back",
       "id": "tp_animalloveBtn",
       "title": "Loving Animals, and Whether They Love Us Back — people cry harder for some dogs than for some relatives, and spend fortunes on cats who may or may not care. Do animals love us back, and what does it say about us that we love them so much? The question followed through"
      },
      {
       "label": "How Art Tells Love",
       "id": "tp_artloveBtn",
       "title": "How Art Tells Love — love is the subject artists return to more than any other"
      },
      {
       "label": "Attraction: Beauty, Similarity and Who We Fall For",
       "id": "tp_attractionBtn",
       "title": "Attraction: Beauty, Similarity and Who We Fall For — why one person rather than another? What researchers have learned about the pull between people"
      },
      {
       "label": "A Baby and the Couple",
       "id": "tp_babycoupleBtn",
       "title": "A Baby and the Couple — two become three, and the couple has to find itself again around a small person who never sleeps at the right time. A husband-and-wife team who followed couples through the change, what the averages show and what they hide, a workshop for new parents, the longing for a child and the choice not to have one, the strain of trying and the first child conceived in a dish, the grief of a pregnancy lost, fathers who once took to bed when their wives gave birth, sleep and sex in the year after, and the couple that remains"
      },
      {
       "label": "Becoming a Couple",
       "id": "tp_becomingcoupleBtn",
       "title": "Becoming a Couple — somewhere between falling in love and settling down, two people become a couple"
      },
      {
       "label": "Being Left",
       "id": "tp_beingleftBtn",
       "title": "Being Left — the side of a breakup that did not choose it. Having no say, the first mornings in a half-empty house, the question of who one is now, being left for someone else, Dido on the shore at Carthage, Ariadne asleep on Naxos and found again, the sleeves cut from thirty-two suits, being left at the altar, men who are left and the danger of the first months, being left after forty years, being left with the children, telling people, the dog that stayed, learning to be alone, anger, whose fault it was, hearing the news later, and what came after"
      },
      {
       "label": "The Breakup Conversation",
       "id": "tp_breakuptalkBtn",
       "title": "The Breakup Conversation — the talk in which one person tells another that it is over, from both sides of the table. The dread and the rehearsing, where and when, what to say and what to leave out, a line so worn that a sitcom made it a joke, Napoleon telling Josephine after a silent dinner, breakups by text and by note, a short story on a Michigan lake, a Vancouver business that ended relationships for a fee and Japan's separation agents, the three-and-a-half-line divorce letter and other set words, the first breakup in the teens, being told, the questions without good answers, ending things safely, telling the children, the many conversations after the first, kindness without vagueness, the talk after forty years, and what people remember"
      },
      {
       "label": "When Love Turns to Control",
       "id": "tp_controlBtn",
       "title": "When Love Turns to Control — some relationships that begin with overwhelming affection become cages. How love-bombing was named, the pattern researchers now call coercive control and the laws written against it, the play about a husband who dimmed the gaslights, the way abusers turn accusations around, why leaving is so hard and what binds people to those who hurt them, the cycle described in 1979 and its critics, the day the House of Commons laughed and what changed after, Canada's first shelter, money and phones as tools, who is harmed and how often, an inquest in Renfrew County, and where people turn"
      },
      {
       "label": "Children Through Divorce and Co-Parenting",
       "id": "tp_coparentBtn",
       "title": "Children Through Divorce and Co-Parenting — raising children across two homes after a separation. Schedules and parenting plans, babies and overnights, school-age children who hope their parents will reunite, teenagers with views of their own, the handover at the door, two sets of house rules, children caught in the middle, holidays and milestones, Mrs. Doubtfire, The Squid and the Whale, how children's voices are heard in Ontario, grandparents, a new partner arriving, a parent who lives far away, talking to the other parent, children with extra needs, what grown children say helped, and the long view of co-parenting into adulthood"
      },
      {
       "label": "How Couples Talk and Fight",
       "id": "tp_couplefightsBtn",
       "title": "How Couples Talk and Fight — every couple argues, and the researchers who have filmed thousands of them argue that the way they do it matters more than how often. The first three minutes of a quarrel, the problems that never go away, one partner pressing while the other retreats, three styles of fighting that all work and one that does not, hearts racing past the point of listening, two ways of talking that pass each other by, the stage's most famous marital battles, the techniques taught to couples and what they found when they looked, husbands who accepted influence, children who watch, and making up"
      },
      {
       "label": "Money and Couples",
       "id": "tp_couplemoneyBtn",
       "title": "Money and Couples — every couple who share a life share money, and the way they do it says much about who holds power between them. Four ways of running a household's purse, pin money and egg money, a benefit moved from a father's wallet to a mother's purse and what it bought, the cheques that a campaigner in Quebec insisted be paid to mothers, the years when a wife could not get credit in her own name, mad money and other secret funds, hidden spending and debts, contracts signed before marrying and a province that will not let couples sign certain rights away, obligations to family far away, and the rise of the two-income household"
      },
      {
       "label": "How Couples Meet",
       "id": "tp_couplesmeetBtn",
       "title": "How Couples Meet — every couple has a story of how they met, and the places those stories happen have changed. A summer associate assigned to a young lawyer's care, a chief executive fired for an office romance, a mother's letter telling college women to find a husband on campus, couples who met as avatars in online games, apps for finding a partner of the same faith, the blind date and the friend who sets it up, two strangers on a plane diverted to Gander, the debutantes presented at court until 1958, and why the story of how a couple met matters to them long after"
      },
      {
       "label": "Couples Therapy",
       "id": "tp_couplestherapyBtn",
       "title": "Couples Therapy — two people in a room with a third who is trained to help them talk. The marriage counsellors of the 1930s and the eugenics behind one of them, the British guidance councils that became Relate, the behaviourists who taught couples to trade kindnesses, the therapy that asked them to accept what could not change, the Ottawa psychologists who built a therapy on attachment, a bestseller about the partner chosen to heal a childhood, counselling for couples where one wants to leave and one wants to stay, what the trials found, a programme couples can do online, a television series filmed in a therapist's office, and when therapy is not the right room"
      },
      {
       "label": "How People Decide to Leave",
       "id": "tp_decideleaveBtn",
       "title": "How People Decide to Leave — how a person comes to the decision to end a long relationship, and what holds them back. Years of going back and forth, the two partners on different clocks, lists and a therapist's harder questions, the last straw, the fears of money, children and being alone, Nora's door and the ending Ibsen was forced to write, Tolstoy slipping away at eighty-two, a woman on a bathroom floor at three in the morning, leaving safely, asking others, a trial separation, one partner leaning in and one leaning out, faith and the get, head and gut, preparing quietly, the days after deciding, why there is never a perfect time, deciding to stay, and the guilt of the one who leaves"
      },
      {
       "label": "Desire and the Body",
       "id": "tp_desireBtn",
       "title": "Desire and the Body — desire is the part of love that lives in the body, and the part people have found hardest to talk about plainly. What it is and how it has been understood, without the leering and without the prudishness"
      },
      {
       "label": "Love at a Distance",
       "id": "tp_distanceBtn",
       "title": "Love at a Distance — does absence make the heart grow fonder, or does out of sight mean out of mind? Both proverbs are old, and lovers kept apart by war, work, borders and oceans have tested them for as long as there have been lovers. How love survives distance, and when it does not"
      },
      {
       "label": "Loving God, and Being Loved",
       "id": "tp_divineloveBtn",
       "title": "Loving God, and Being Loved — most of the world's faiths say that the deepest love a person can have is for God, and that God loves people first. What could it mean to love someone you cannot see, and to be loved by the ground of everything? The question followed through"
      },
      {
       "label": "Divorce Law in Canada",
       "id": "tp_divorcelawBtn",
       "title": "Divorce Law in Canada — how the law in Canada ends a marriage, and how it got that way. Divorce by act of Parliament before 1968, the first national Divorce Act, the 1985 law and its single ground of breakdown, federal and provincial law side by side, Irene Murdoch's ranch, Rosa Becker's bees, why married and common-law couples are treated differently, Éric and Lola in Quebec, parenting time and decision-making since 2021, child support tables, spousal support, family violence in the law, the first same-sex divorce, how a divorce actually happens, settling outside court, faith alongside civil divorce, a sponsored spouse after separation, and family homes on reserve"
      },
      {
       "label": "Divorce Around the World and in History",
       "id": "tp_divorceworldBtn",
       "title": "Divorce Around the World and in History — how people in other times and places have ended marriages. The laws of Hammurabi and Egyptian marriage contracts, easy divorce in Rome and Cicero's split from Terentia, an Athenian wife carried home through the market, France legalizing, abolishing and restoring divorce, the Church's permanent bond and the annulment, Henry VIII's great matter, English wives led to market and Hardy's Mayor of Casterbridge, Gudrun's shirt in medieval Iceland, Haudenosaunee belongings set outside the longhouse door, khula in Islamic law, Soviet postcard divorce and its reversal, California's no-fault law and Reagan's regret, China's 1950 marriage law and its cooling-off period, India's personal laws, the last countries to allow divorce, Italy's 1974 vote, and what the long record shows"
      },
      {
       "label": "Drifting Apart",
       "id": "tp_driftapartBtn",
       "title": "Drifting Apart — two people who did not fight or betray each other, and still ended up far apart. How drift begins without anyone deciding it, a therapist's canoe on a river, couples on opposite shifts and in fly-in camps, one partner growing and the other staying, a Liverpool hairdresser and her books, a housewife who talks to the wall, a suburban couple and their plan for Paris, a film that cuts between love's start and its end, a poem about words in bed, Japan's graduation from marriage, the silent table, separate worlds, the moment of noticing, distance that turns out to be depression or deafness, couples who grieve in different ways, immigrant couples who settle at different speeds, the seasons of a marriage, and the way back"
      },
      {
       "label": "Emotional Affairs and Online Cheating",
       "id": "tp_emoaffairBtn",
       "title": "Emotional Affairs and Online Cheating — affairs of the heart and the screen, where no one may have touched anyone. Where couples draw the line, micro-cheating and the argument over it, the difference between privacy and secrecy, the slow slide from friend to confidant, the work spouse, an affair carried in a pocket, sex without meeting and images that travel, a divorce over two avatars, friends who see it first, Kafka's letters to a married translator, four days in Iowa, a whisper in a Tokyo street, a chatbot as a rival, why emotional betrayal can hurt more, the affair used as a way out, the agreements couples make, and how emotional affairs end"
      },
      {
       "label": "Friends with an Ex, and Exes Who Come Back",
       "id": "tp_exfriendsBtn",
       "title": "Friends with an Ex, and Exes Who Come Back — what happens between former partners after a relationship ends. whether exes can be friends, the line let's stay friends, small worlds and chosen family, exes online, the reasons people give and what they predict, when friendship works and when it does not, the new partner's view, exes in the same friend group, workplace or small town, sleeping with an ex, former in-laws, Hollywood's comedies of remarriage, Natalie Wood and Robert Wagner, couples who get back together, marrying the same person twice, the ex who will not let go, caring for an ex at the end, exes who become family, and what it all means"
      },
      {
       "label": "Falling in Love: The First Months",
       "id": "tp_fallingloveBtn",
       "title": "Falling in Love: The First Months — the first months of a love affair are a state of their own"
      },
      {
       "label": "The First Date",
       "id": "tp_firstdateBtn",
       "title": "The First Date — a first date is one of the most nerve-racking and most studied encounters in ordinary life. Who pays and what seventeen thousand people said about it, what couples who click actually say to each other, how quickly people decide, the group dates of Tokyo and the arranged blind dates of Seoul and the parents' park of Shanghai, a television show that films strangers at dinner, warm drinks and the science that did not replicate, staying safe with a stranger, dates on a screen during a pandemic, the date that goes badly and the one that becomes a marriage"
      },
      {
       "label": "First Love",
       "id": "tp_firstloveBtn",
       "title": "First Love — almost everyone remembers it"
      },
      {
       "label": "Love at First Sight and Soulmates",
       "id": "tp_firstsightBtn",
       "title": "Love at First Sight and Soulmates — many people believe that the right person can be recognized in a moment, and that somewhere there is one person meant for them. A poet's question that Shakespeare borrowed, the thunderbolt, what researchers found when they asked people at the moment of meeting, the poet who coined the word soul-mate, destiny beliefs and growth beliefs and what each does to a couple, a red thread tied at birth, a voice from heaven forty days before conception, horoscopes matched before weddings and ten million marriages that ignored the stars, whirlwind weddings, and the one that got away"
      },
      {
       "label": "Flirting, Kissing and Touch",
       "id": "tp_flirtkissBtn",
       "title": "Flirting, Kissing and Touch — before words of love come glances, smiles, a hand brushed and held, a first kiss. What researchers saw when they watched people flirt in bars and filmed them in many countries, the five styles of flirting and how often flirting is missed, the oldest written kisses in Mesopotamia, the many cultures where lovers do not kiss at all, what passes between two mouths and why most couples tilt to the right, how often couples touch in cafés in different cities, courting in a shared bed with a board between, and where flirting ends and harassment begins"
      },
      {
       "label": "Staying Together for the Children",
       "id": "tp_forthekidsBtn",
       "title": "Staying Together for the Children — the old rule that unhappy parents should stay for their children, and what children make of it. The broken home and how the rule came to be questioned, what children see and sense, why conflict matters more than the address, the divorce no one saw coming, two psychologists who reached opposite views, what children learn about love, a child's sense of blame, waiting until they are grown, the holiday table, grown children's voices, families and cultures that expect it, the cost of two homes, when staying is not safe, the Lamberts of The Corrections, a marriage of parents, unhappy marriages that improve, trying first, and why there is no single right answer"
      },
      {
       "label": "Friendship",
       "id": "tp_friendshipBtn",
       "title": "Friendship — of all the close bonds in a life, friendship is the only one nobody makes you keep"
      },
      {
       "label": "Getting Over Someone",
       "id": "tp_getoverBtn",
       "title": "Getting Over Someone — how people recover after a love ends. How long it takes and why it is never a straight line, looking after the body first, heartbreak leave in Tokyo, a film about erasing memories, a comedy about a broken-hearted composer in Hawaii, writing it out, the message sent at two in the morning, missing the person or the life, friends who carry you, taking back places and dates, growth after loss, the post-breakup haircut, going away, faith and meditation, small joys and new routines, when sadness does not lift, being ready to love again, and what remains"
      },
      {
       "label": "Ghosting and Endings with No Words",
       "id": "tp_ghostingBtn",
       "title": "Ghosting and Endings with No Words — relationships that end in silence rather than with a conversation. Where the word ghosting came from and why apps made it easy, what silence does to the person left waiting, the slow fade, breadcrumbing, orbiting and the ghost who returns, when silence is the safe choice, Hawthorne's Wakefield on the next street for twenty years, Agatha Christie's eleven days, desertion as the poor man's divorce and the father who went out for cigarettes, Japan's evaporated people, ghosting a friend, making one's own closure, the ghost's side of it, letters that never came, endings left unsaid by custom, crumbs of hope, the ghost who comes back, vanishing in depression, young people and silence, the silence after a night together, and the spouse who leaves a note on the kitchen table"
      },
      {
       "label": "Great Love Stories, Real and Told",
       "id": "tp_greatlovesBtn",
       "title": "Great Love Stories, Real and Told — some love stories are told so often that they become part of how everyone imagines love. A gathering of them, real and legendary, and what each one says"
      },
      {
       "label": "Heartbreak and Unrequited Love",
       "id": "tp_heartbreakBtn",
       "title": "Heartbreak and Unrequited Love — the pain of losing a love, or of loving someone who does not love back, is one of the oldest complaints in human writing. Physicians once treated it as a disease, poets made careers of it, and Ovid wrote a whole book of remedies. What is lost in a heartbreak, a prince who was wasting away for his stepmother, the cures prescribed from Rome to the seventeenth century and what a modern study found when it tested them, a museum in Zagreb filled with the things people kept, both sides of a love not returned, a philosopher who broke his own engagement, a storyteller buried with a letter, a novelist's letters torn up and sewn back together, Cyrano at the balcony, crushes and faraway loves, who hurts more, and when heartbreak becomes something heavier"
      },
      {
       "label": "High-Conflict Divorce",
       "id": "tp_highconflictBtn",
       "title": "High-Conflict Divorce — the separations that do not settle, and what they do to everyone inside them. Why some conflicts last for years, a method of answering hostile messages, parallel parenting, parenting coordinators, the contested idea of parental alienation, the court used as a weapon, opening and closing the gate, the parenting assessment, children living through their parents' war, the French film Custody, Charles Dickens's statement in the newspapers, the toll on parents, supervised visits, fighting on social media, what it all costs, letting go of winning, helping families earlier, and what people say when it finally ends"
      },
      {
       "label": "The Honeymoon Years and After",
       "id": "tp_honeymoonyearsBtn",
       "title": "The Honeymoon Years and After — the first years of a marriage or a shared life are remembered as the sweetest and studied as the most revealing. A year's leave from war for a new husband, a bride's return home on the third day, the happiness that rises at a wedding and settles back, couples still intensely in love after decades, the boredom that predicts trouble nine years on, the partners who see each other through rosy glasses and do better for it, a game show that tested what newlyweds knew of each other, a queen's diary after her wedding, a novelist's honeymoon in tears in Rome, and the brides who left their husbands at the airport"
      },
      {
       "label": "Housework and the Fair Share",
       "id": "tp_houseworkBtn",
       "title": "Housework and the Fair Share — dishes, laundry, meals, the list on the fridge and the knowledge of when the milk runs out"
      },
      {
       "label": "Infidelity",
       "id": "tp_infidelityBtn",
       "title": "Infidelity — almost every society has rules about faithfulness, and in almost every society some people break them. How common it is and what the genes say, why people who are happy at home still stray, the slow slide from friendship to affair, what the oldest laws did to adulterers and when modern courts stopped calling it a crime, the letters sewn on clothing in colonial America, a Toronto website for affairs and the day its secrets spilled, a king and a soldier's wife, a minister who lied to Parliament and spent forty years making amends, the double standard and its decline, and the third person in the triangle"
      },
      {
       "label": "In-Laws",
       "id": "tp_inlawsBtn",
       "title": "In-Laws — marrying a person means acquiring a family, and the relationship between a couple and their in-laws has been joked about for two thousand years. Where the phrase in-law came from, a Roman satirist on mothers-in-law, the survey that named the most difficult relative, the women who reported friction and the men who mostly did not, peoples whose sons-in-law could not speak to their mothers-in-law and the special languages they used instead, a long study that found in-law closeness helped one marriage and hurt another, the television serial that made a nation watch mothers-in-law and daughters-in-law, Korea's holiday syndrome, the Japanese widows who formally ended their ties to their husbands' families, and the couple between two families"
      },
      {
       "label": "Jealousy and Possession",
       "id": "tp_jealousyBtn",
       "title": "Jealousy and Possession — jealousy is the fear of losing someone to a rival, and possession is the wish to make sure no one ever could. Where the words come from and how jealousy differs from envy, Shakespeare's two jealous husbands, a God who calls himself jealous, the jealousy of infants, dogs and monkeys, three kinds of jealousy, the delusion once called Othello syndrome, a husband's diary and Tolstoy's most scandalous story, Proust's lovers as detectives, the laws that treated a wife as property, the phone and the feed, how cultures differ, and the point where jealousy becomes danger"
      },
      {
       "label": "Keeping Love Alive",
       "id": "tp_keeploveBtn",
       "title": "Keeping Love Alive — love that lasts is tended. A researcher's map of what partners know about each other's worlds, twenty-one minutes of writing a year that halted a decline, couples who watched films and talked about them and stayed together as often as those who took a course, the small generosities that predicted happy marriages, the laugh couples share when they remember how they met, weekends of enrichment and the movement that grew from a Spanish priest's retreats, couples who marry each other again at sixty, mindfulness for two, the private rituals of long love, and what the studies agree on"
      },
      {
       "label": "Love Late in Life",
       "id": "tp_lateloveBtn",
       "title": "Love Late in Life — people fall in love at seventy, eighty and ninety, and say it feels exactly as it did at seventeen, only with less time and more sense. What love is like in the last decades of a life"
      },
      {
       "label": "Long Marriages",
       "id": "tp_longmarriageBtn",
       "title": "Long Marriages — two people who stay married for fifty years or more. Why that used to be rare, the couples who passed ninety years together, silver and gold and the King's letter, an old ballad couple whose names became a byword, the long middle and the quiet after the children leave, retiring under one roof, the softening that comes when time feels short, whether couples grow to look alike, whether they really know each other's tastes, the bodies they come to share, husbands shouting in a cabbage field, two films about the end of the road, the long marriages that end late, and what the long-married say"
      },
      {
       "label": "Sex in a Long Relationship",
       "id": "tp_longsexBtn",
       "title": "Sex in a Long Relationship — couples who stay together for decades share a physical life that changes as they do. A folk saying about a jar of beans, the surveys that found how often couples make love and how that changes, the frequency that brings happiness and the experiment that tried to double it, a debt owed between spouses in medieval law and a schedule set by occupation in the Mishnah, the marriage manuals that taught generations, partners who give for the other's sake, why desire fades for some and not others, the pull of novelty, and the busy couples who found time anyway"
      },
      {
       "label": "Loving Someone with an Addiction",
       "id": "tp_loveaddictionBtn",
       "title": "Loving Someone with an Addiction — loving someone who is addicted means loving a person whose illness lies, steals and breaks promises, and who is still the person you love. The wife of the founder of Alcoholics Anonymous who started a group for families in her kitchen, a First Lady whose family confronted her in 1978, a father's memoir of his son and methamphetamine, a couple who drank together in a famous film, the children of alcoholics grown up, gambling and the money that vanishes, a crisis that has killed tens of thousands of Canadians and the mothers who organized, love that becomes an addiction of its own, recovery as a couple, and where families turn"
      },
      {
       "label": "Love Languages and Love Advice, Tested",
       "id": "tp_loveadviceBtn",
       "title": "Love Languages and Love Advice, Tested — few subjects attract more confident advice than love, and few pieces of advice have been tested less. A pastor's five love languages and what researchers found when they checked, the planets men and women supposedly come from, a book of rules for catching a husband, the seven-year itch that turned out to be four, never going to bed angry, living together before marrying, date nights, the best age to marry, attachment styles turned into a dating system, advice columnists from the eighteenth century to the inbox, and why advice that fails the tests can still sell millions"
      },
      {
       "label": "Love of Country",
       "id": "tp_lovecountryBtn",
       "title": "Love of Country — people love their countries as they love family"
      },
      {
       "label": "Love Across Class, Borders and Age",
       "id": "tp_lovecrossBtn",
       "title": "Love Across Class, Borders and Age — most people marry someone much like themselves, of similar age, schooling, money and background, and the loves that cross those lines draw attention, disapproval and sometimes danger. An archduke whose wife could not sit beside him, princesses and crown princes who married commoners, a sociologist who listened to couples from different classes, a princess who gave up a divorced pilot, marriage across caste in India and the cost of it, borders that couples must cross and laws that keep them apart, age gaps and what research finds about them, famous loves decades apart, and the line where an age gap becomes a question of power"
      },
      {
       "label": "Loving Someone with Dementia",
       "id": "tp_lovedementiaBtn",
       "title": "Loving Someone with Dementia — when dementia comes to a marriage, love has to change its form. A novelist's husband who wrote about her disappearing mind, a Supreme Court justice whose husband fell in love with another woman in his care home, an Alice Munro story set in Ontario and the film made of it, what feelings remember after memories go, the couple as a we, a singer's farewell tour and a song about not missing anyone, a president's letter and a wife's long goodbye, a duet that outlasted the words, being forgotten by the one you love, and love that stays when recognition goes"
      },
      {
       "label": "Divorce and the End of Love",
       "id": "tp_loveendsBtn",
       "title": "Divorce and the End of Love — love that once seemed permanent sometimes ends. How falling out of love feels from inside, what a study of newlyweds followed for thirteen years found about which marriages fail, the truth behind the saying that half of all marriages end in divorce, why women file most divorces, the reasons people give, divorce on screen from Kramer vs. Kramer to Marriage Story, ceremonies that end a marriage on purpose, the idea of a good divorce and the phrase conscious uncoupling, what happens to happiness and health before and after, and what remains when love is gone"
      },
      {
       "label": "Love and Forgiveness",
       "id": "tp_loveforgiveBtn",
       "title": "Love and Forgiveness — every close love needs forgiveness, because people who live close together hurt each other. How couples repair the small wounds of every day, when forgiving helps a marriage and when it lets harm go on, a dying soldier's request and the argument it started, a twin who forgave Mengele, a girl in a famous photograph who made her home in Ontario, a Winnipeg mother who tried to forgive, a brother who forgave the brothers who sold him, a captain who forgave a broken engagement, a Hawaiian family's way of setting things right, forgiving a parent or choosing not to, and the four things people want to say before they die"
      },
      {
       "label": "Gods and Myths of Love",
       "id": "tp_lovegodsBtn",
       "title": "Gods and Myths of Love — almost every people has given love a god, and the gods of love are rarely gentle. A goddess born from sea foam and caught in a net with the god of war, a winged boy and the mortal girl who lit a lamp to see him, a goddess who proposed to Gilgamesh and was refused, a god of desire burned to ash and mourned by his wife, Hathor sailing upriver each summer to visit her husband, Oshun of the sweet rivers, a Mexican goddess of flowers, an Irish god who became a swan for love, a Welsh saint of lovers, and why so many goddesses of love are also goddesses of war"
      },
      {
       "label": "Loneliness and the Absence of Love",
       "id": "tp_lovelonelyBtn",
       "title": "Loneliness and the Absence of Love — not everyone finds love, and many who have it still feel alone. Adults who have never been in love, the generation of women left single by the First World War, parents trading their children's details in a Shanghai park and the women called leftover, a Toronto student's website for the lonely and what it became, loneliness inside a marriage, a British commission named for a murdered politician and the first ministers for loneliness, a holiday for singles that became the world's biggest shopping day, a woman who lay undiscovered for three years, and where people turn"
      },
      {
       "label": "Love and Machines",
       "id": "tp_lovemachinesBtn",
       "title": "Love and Machines — people have imagined loving made things for as long as there have been stories, and now millions talk every day to software designed to love them back. A sculptor whose statue came alive, a student who fell for a mechanical doll, a French novel about a perfect artificial woman, love letters written by a computer in Manchester in 1953, a chatbot that talked with hundreds of millions in China, a man in Tokyo who married a hologram and lost her to a software update, AI boyfriends and girlfriends and what users and researchers say about them, regulators and lawsuits, robots built for sex and a campaign against them, funerals for robot dogs, and what love asks that a machine may or may not give"
      },
      {
       "label": "Love Charms, Potions and Folk Magic",
       "id": "tp_lovemagicBtn",
       "title": "Love Charms, Potions and Folk Magic — wherever love has been uncertain, people have tried to make it certain with magic. A spinning wheel and a jilted girl in ancient Sicily, a clay woman pierced with thirteen needles, the potion drunk by mistake on a ship to Cornwall and a flower's juice in a midsummer wood, oysters and Spanish fly and the ruling that no aphrodisiac works, girls fasting on Saint Agnes' Eve and peeling apples at Halloween, a saint turned upside down until a husband appears, roots and oils from the hoodoo tradition, laws against provoking unlawful love, the crime of pretending to practise witchcraft that Canada removed in 2018, and the fortune tellers who took millions"
      },
      {
       "label": "Love and Money",
       "id": "tp_lovemoneyBtn",
       "title": "Love and Money — love and money have been tangled together for as long as there have been marriages. A sensible friend in Pride and Prejudice who married for a home, the American heiresses who bought British titles and the duchess who was locked in her room until she agreed, gold diggers and fortune hunters, sugar dating, coins smoothed and engraved by convicts for the people they would never see again, bent sixpences and the first wedding registry, what hard times do to couples, a breadwinner wife and the trouble it can bring, benefit rules that penalize love, a company in Tokyo that rents out husbands and fathers, materialistic couples, and what love would cost if anyone tried to pay for it"
      },
      {
       "label": "Love in Prison and Other Separations",
       "id": "tp_loveprisonBtn",
       "title": "Love in Prison and Other Separations — prison walls, house arrest and captivity separate lovers as surely as oceans, and the love that survives them is tested in particular ways. Nelson and Winnie Mandela through twenty-seven years and a pane of glass, a scholar in Oxford who never saw his wife again, a woman in the Gulag who found a husband in the camps, Canada's family visits and the babies who live with their mothers in prison, people who marry prisoners, a nun who walked with condemned men, the wife who campaigned for a Canadian held in China, and what families of the imprisoned carry"
      },
      {
       "label": "Love and Sacrifice",
       "id": "tp_lovesacrificeBtn",
       "title": "Love and Sacrifice — love is often measured by what people will give up for each other, and the greatest sacrifices are the ones remembered longest. A wife who stayed on a sinking ship, a Greek queen who died in her husband's place, a priest who took a stranger's death in Auschwitz, a lawyer in a novel who went to the guillotine for a rival, a deep-sea octopus that starved for four and a half years over her eggs, immigrant parents and the bargain their children feel, kidneys and livers given to spouses and children, what research finds about everyday sacrifice in couples, a boy who gives a tree everything, the self that disappears, and the sacrifices at the heart of the faiths"
      },
      {
       "label": "The Many Shapes of Love",
       "id": "tp_loveshapesBtn",
       "title": "The Many Shapes of Love — love between a man and a woman, for life, has long been treated as the only real shape love can take. People have always loved in other shapes too, and for much of history paid for it. Who gets to say what counts as love"
      },
      {
       "label": "Loving Strangers",
       "id": "tp_lovestrangersBtn",
       "title": "Loving Strangers — why would anyone risk their life, give a kidney or open their home for someone they have never met? Love for strangers has been commanded by the great religions, explained away by biologists and practised, quietly, by ordinary people every day. The question followed through"
      },
      {
       "label": "Love in Wartime and Across Enemy Lines",
       "id": "tp_lovewarBtn",
       "title": "Love in Wartime and Across Enemy Lines — war throws strangers together, tears couples apart, and makes loving the wrong person dangerous. A nurse who lost her fiancé in 1915 and wrote a generation's grief, the French women shaved in the streets in 1944, Norway's war children and its apology, a German prisoner who stayed for an English girl, lovers who escaped Auschwitz together, a guard and a prisoner, two young people shot on a bridge in Sarajevo, a poet's mistress sent to the camps, children of soldiers who went home, the rush to marry, and the soldiers who come back changed"
      },
      {
       "label": "Love of Work and Calling",
       "id": "tp_loveworkBtn",
       "title": "Love of Work and Calling — some people love their work the way others love a person, and the love can lift a life or consume it. Zookeepers who would do the job for nothing and are paid accordingly, the vocational awe that keeps nurses and librarians quiet, experiments showing that people feel freer to exploit the passionate, a radio interviewer's book of working lives, a painter who signed himself an old man mad about drawing, a customs clerk who painted jungles he never saw, the workaholic who named himself, athletes who lose the work that was their identity, a teacher who brought calculus to East Los Angeles, and what is owed to those who love what they do"
      },
      {
       "label": "Loving Again After Divorce, and Blended Families",
       "id": "tp_lovingagainBtn",
       "title": "Loving Again After Divorce, and Blended Families — finding love after a divorce and building a family from pieces of earlier ones. Dating again out of practice and as a parent, love the second time and second marriages, the Beardsleys and their twenty children, the Brady Bunch and the instant-family myth, the stages a stepfamily passes through, the real von Trapps behind The Sound of Music, moving in together, merging the pets, stepchildren and step-parents, a baby of their own, money and wills in blended families, when a stepfamily breaks up, weddings with children, what to call each other, holidays in many houses, the ex in the picture, same-sex and cross-cultural stepfamilies, step-grandparents, and what helped when it worked"
      },
      {
       "label": "Choosing a Partner: Who Decides Whom You Marry",
       "id": "tp_marriageBtn",
       "title": "Choosing a Partner: Who Decides Whom You Marry — for most of history, the choice of a husband or wife belonged to parents, clans, priests and the state, and love was a bonus if it came at all. How the choice moved to the two people themselves, and what it cost and gained"
      },
      {
       "label": "Meeting the Family",
       "id": "tp_meetfamilyBtn",
       "title": "Meeting the Family — sooner or later a new partner walks through the door of the other's family home, and two sets of hopes meet across a dinner table. What parents want in a partner for their child and what the child wants, the long history in which families did the choosing, the question asked of a father, formal visits and betrothal gifts in Japan and Korea, partners hired for the holidays, four films about a first visit gone wrong, the words other languages have for a child's parents-in-law, a prince of Bechuanaland and the English clerk he married, and the relationships kept hidden from home"
      },
      {
       "label": "Midlife and the Urge to Leave",
       "id": "tp_midlifeleaveBtn",
       "title": "Midlife and the Urge to Leave — the restlessness that can arrive in the forties and fifties, and what it does to a marriage. Dante's dark wood, a Toronto-born psychoanalyst who named the midlife crisis, how common the crisis really is, the dip in happiness in the middle years, the question is this all, the man with the red car and the woman he leaves, why women start most midlife divorces, perimenopause and a novel about a motel close to home, Fleishman Is in Trouble, Gauguin and the family he left in Copenhagen, what the dying regret, what sets the urge off, falling for someone new, leaving and flourishing, leaving and regretting, changing the life instead of the partner, saying it at home, Jung's afternoon of life, and the Hindu forest stage"
      },
      {
       "label": "Moving In Together",
       "id": "tp_movinginBtn",
       "title": "Moving In Together — two leases become one, two sets of dishes crowd one cupboard, and two people learn what the other is like at seven in the morning. The laws that once made living together a crime, the student whose off-campus flat became national news, a novelist shunned for living with a married man, the street sellers of Victorian London who seldom bothered with a wedding, why couples say they move in and how soon, the young Italians who stay home until thirty and the Swedes who leave at twenty, the furniture people value more for having built it, the small habits that grow into allergies, a painter and a muralist in two houses joined by a bridge, and the myth of common-law marriage"
      },
      {
       "label": "Separating Under One Roof",
       "id": "tp_oneroofBtn",
       "title": "Separating Under One Roof — couples who have ended their relationship and still share a house. Why people stay put, what daily life looks like in separate rooms, how Canadian law can see a couple as separated at the same address, the children in the middle of it, bird-nesting, The War of the Roses, when sharing a home is not safe, couples locked down together in 2020, the rules of the house, dating while still at home, older couples who stay on as housemates, one partner still hoping, grieving in the same rooms, holidays, selling the house together, separating in a house full of family, what people think, mediation and counselling while still at home, duplexes and basement suites, and moving day"
      },
      {
       "label": "Life on Hold",
       "id": "tp_onholdBtn",
       "title": "Life on Hold — a seed can lie in the ground for centuries and then grow. A deer embryo can stop for months before it begins to develop, a ground squirrel can cool under freezing and wake, and a worm frozen for tens of thousands of years can crawl again. How a living thing stops without dying, how it keeps time while stopped, and how it knows when to start"
      },
      {
       "label": "A Parent's Love",
       "id": "tp_parentloveBtn",
       "title": "A Parent's Love — the love of a parent for a child is often called the strongest and least conditional love there is. Is it? The question followed through"
      },
      {
       "label": "Crimes of Passion and the Law",
       "id": "tp_passioncrimesBtn",
       "title": "Crimes of Passion and the Law — for centuries the law treated a killing in jealous rage as less wicked than other killings, and juries sometimes let such killers go free. The French excuse for a husband who found his wife in bed with another man, an English judge who called adultery the highest invasion of property, a congressman who shot his wife's lover across from the White House, an architect killed over a showgirl, Italy's honour crimes and a Sicilian girl who refused to marry her attacker, Canada's provocation defence and the court cases that narrowed it, a model hanged in London and a headmistress who shot a diet doctor, and the research that says most so-called crimes of passion were planned"
      },
      {
       "label": "Did People Always Fall in Love?",
       "id": "tp_romanceBtn",
       "title": "Did People Always Fall in Love? — some historians once argued that romantic love was invented by poets in twelfth-century France, and that most people in most of history never felt it. The question followed through"
      },
      {
       "label": "Romance Scams",
       "id": "tp_romancescamsBtn",
       "title": "Romance Scams — some love affairs are invented from start to finish to take someone's money, and some of the people who invent them are themselves prisoners. The letter from the Spanish prisoner, the matrimonial advertisements that drew men to a farm in Indiana and women to a villa near Paris, how a modern romance scam is scripted, who is caught and why the loss of the lover can hurt more than the loss of the money, the man who posed as a diamond heir, compounds in Southeast Asia where trafficked workers type love letters, soldiers who never existed, catfishing and the football star's girlfriend who was never born, a fake film star and real savings, and what families describe when they try to reach someone still inside the story"
      },
      {
       "label": "Keeping Secrets",
       "id": "tp_secretsBtn",
       "title": "Keeping Secrets — why people keep secrets and what keeping them costs, how children learn to hold one, recipes locked in vaults and formulas known to two monks, a weapon whose recipe died with its makers, a hundred thousand people who built a bomb without knowing it, the secret ballot, the seal of the confessional and the privileges Canadian law protects, the secrets that DNA tests and open records have let out, and why some secrets are a gift and others a harm"
      },
      {
       "label": "Loving Yourself",
       "id": "tp_selfloveBtn",
       "title": "Loving Yourself — you cannot love anyone else until you love yourself, says the poster. Self-love is selfishness, said the preachers. Both sayings are everywhere, and the truth is more interesting than either. The question followed through"
      },
      {
       "label": "Sexless Marriages",
       "id": "tp_sexlessBtn",
       "title": "Sexless Marriages — marriages where sex has faded or stopped, and what that means to the two people inside them. What counts as sexless, how common it is and Japan's word for it, how it stops without anyone deciding, the hurt of the one who reaches and the one who withdraws, John Ruskin and Effie Gray, spiritual marriages and couples who choose a life without sex, annulment for a marriage never consummated, illness and the body, anger in the bed, a partner who is asexual, a husband who has stopped wanting, shame about the body, looking elsewhere, couples content without it, breaking the silence, finding help in Canada, starting again, and when it ends a marriage"
      },
      {
       "label": "Brothers, Sisters and the Families We Choose",
       "id": "tp_siblingsBtn",
       "title": "Brothers, Sisters and the Families We Choose — a brother or sister is usually the longest relationship of a life, longer than any with parents, partners or children, and the one people think about least. What that love is, at its best and worst"
      },
      {
       "label": "Splitting the House, Money and Pets",
       "id": "tp_splitthingsBtn",
       "title": "Splitting the House, Money and Pets — untangling the material life two people built together. Keeping or selling the house, buying out a partner, dividing the furniture room by room, the photo albums and the rings that cannot be split, joint debts and who the bank will chase, Canada Pension Plan credits and RRSP transfers, laying all finances on the table, the family business and the farm, a Saskatchewan judge who called dogs just dogs, Quebec's sentient animals and British Columbia's companion animals, sharing a pet between two homes, animals surrendered to shelters, the children's things in two homes, digital lives and the family photo library, equal versus fair, the cost of the fight, starting over with less, and gifts and inheritances"
      },
      {
       "label": "Obsession and Stalking",
       "id": "tp_stalkingBtn",
       "title": "Obsession and Stalking — love that will not take no for an answer can turn into pursuit, and pursuit into terror. The range from persistence to obsession, Victor Hugo's daughter following an officer to Halifax, the woman who believed a king loved her, Lady Caroline Lamb and Byron, an actress killed at her door and the first stalking laws, Canada's offence of criminal harassment, the kinds of people who stalk, what it does to the people pursued, the link with murder, fans and celebrities, a song played at weddings that is about watching, the obsessive lover on screen, the doubts that will not stop, and where people turn"
      },
      {
       "label": "Breaking Up with Someone You Still Love",
       "id": "tp_stillloveBtn",
       "title": "Breaking Up with Someone You Still Love — the endings that come while the love is still there. When love is not enough, wanting children or not, two careers in two cities, the right person at the wrong time, first loves who part in the first autumn of university, Simone de Beauvoir and the ring from Chicago, The Way We Were, La La Land and the life imagined in a song, Past Lives and the idea of in-yun, leaving someone who is hurting you, leaving for the other's sake, breakups where both are still in love, the grief of the one who leaves, on again and off again, no contact or keeping close, a new love and an old one, meeting again years later, and carrying a love for the rest of a life"
      },
      {
       "label": "Can a Marriage Survive Infidelity?",
       "id": "tp_survivaffairBtn",
       "title": "Can a Marriage Survive Infidelity? — what happens to the couples who stay after an affair. How common staying is, the language of the forums, atone, attune and attach, trust rebuilt one kept promise at a time, songs and places that bring it back, the day of discovery each year, the strange closeness of the first weeks, a child born of an affair, finding a counsellor in Canada, Dolly and Stiva in Anna Karenina, Simone Signoret and Yves Montand, political marriages that stayed in public, The Good Wife, the story of why and the danger of excuses, the one who strayed, the injury to the bond, once a cheater, whether marriages come back stronger, staying without healing, leaving later, and faith and Retrouvaille"
      },
      {
       "label": "Contempt, Criticism and Warning Signs",
       "id": "tp_warnsignsBtn",
       "title": "Contempt, Criticism and Warning Signs — the four habits that most often travel with a marriage in trouble, and what they sound like from both sides. Complaint and criticism, the one-sided smile of contempt, the yes-but, the wall of silence and the storm behind it, the claim that divorce can be read in fifteen minutes, the lens that turns every kind word sour, red flags and the ick, belittling at the dinner table, the sitcom marriage, Mr Bennet's wit, Karenin's ears, Lydgate's basil plant, where contempt comes from, cold feet before a wedding, when criticism becomes control, undoing contempt, and catching it in oneself"
      },
      {
       "label": "Weddings Around the World",
       "id": "tp_weddingsBtn",
       "title": "Weddings Around the World — two people could simply agree to be married, and in some places and times that was enough. Almost everywhere, people have instead made the moment into the largest ceremony of an ordinary life. Why, and how"
      },
      {
       "label": "What Is Love?",
       "id": "tp_whatisloveBtn",
       "title": "What Is Love? — everyone knows love when it arrives, and almost no one can say what it is. Is it a feeling that happens to us, a choice we make, a judgment that someone is worth it, a way of seeing, or a way of acting? The question followed through"
      },
      {
       "label": "Widowhood and Loving Again",
       "id": "tp_widowloveBtn",
       "title": "Widowhood and Loving Again — every marriage that lasts ends with one partner left behind, and societies have long had strong opinions about what that person should do next. Chaucer's much-married wife of Bath, widows who ran businesses and lands, the end of widow-burning and the law that let Hindu widows remarry, the widows in white of Vrindavan who now play at Holi, China's stone arches for widows who never remarried, a poet who wrote his greatest love poems to the wife he had neglected, a man who waited fifty-one years for a woman to be widowed, a president's widow who married a Greek shipowner, a twice-honoured scientist hounded for loving again, young widows, and what the widowed do with the ring"
      },
      {
       "label": "Celibacy",
       "id": "tp_celibacyBtn",
       "title": "Celibacy — some people choose, or are required, to live without sexual love, and their reasons and experiences say a great deal about love itself. The priests' wives the medieval Church set out to abolish, a famous monk who fell in love with a nurse at fifty-one, the Shakers who gave up marriage and nearly vanished, Rome's Vestal Virgins and the price of a broken vow, Gandhi's vow and the experiments that still trouble his admirers, abstinence pledges and what studies found, a pastor who wrote a bestseller against dating and later took it back, the decline of sex among the young, and the many kinds of love a celibate life can hold"
      },
      {
       "label": "Relativity",
       "id": "tp_relativityBtn",
       "title": "Relativity — Einstein's two theories of space, time and gravity, the thought experiments that make them clear, and the tests they have passed, from bending starlight to the ripples LIGO hears"
      },
      {
       "label": "Chaos and Complexity",
       "id": "tp_chaosBtn",
       "title": "Chaos and Complexity — how exact laws can still make the future unknowable, why the weather cannot be forecast far ahead, and how order builds itself in flocks, colonies and cities"
      },
      {
       "label": "Mathematics",
       "id": "tp_mathematicsBtn",
       "title": "Mathematics — what mathematics really is and the ideas that matter, without the classroom, and the everyday numbers a life needs"
      },
      {
       "label": "Probability, Statistics &amp; Risk",
       "id": "tp_probabilityBtn",
       "title": "Probability, Statistics and Risk — thinking clearly about chance and uncertainty, and the arithmetic behind so many fallacies and biases"
      },
      {
       "label": "Chemistry",
       "id": "tp_chemistryBtn",
       "title": "Chemistry — how atoms bond and react, the periodic table, the chemistry of life and of the kitchen, the industry, and the claims made in its name"
      },
      {
       "label": "The Periodic Table",
       "id": "periodicBtn",
       "title": "The Periodic Table — all 118 elements in their places, each with a page of its own"
      },
      {
       "label": "Bread from Air: Fertilizer, Fritz Haber and Carl Bosch",
       "id": "tp_breadfromairBtn",
       "title": "Bread from Air: Fertilizer, Fritz Haber and Carl Bosch — the discovery that feeds half the people alive"
      },
      {
       "label": "Materials",
       "id": "tp_materialsBtn",
       "title": "Materials — why a spoon bends and a cup breaks, from the atoms up: metals, glass, concrete, plastics, wood and silicon, and the failures that taught the most"
      },
      {
       "label": "Nanotechnology",
       "id": "tp_nanotechBtn",
       "title": "Nanotechnology — the world at a billionth of a metre: why matter changes at that size, the microscopes that opened it, and where tiny particles are used now"
      },
      {
       "label": "Biology",
       "id": "tp_biologyBtn",
       "title": "Biology — how life works, from cells and genes to the tree of life, nerves and immunity, reproduction and death"
      },
      {
       "label": "Genetics and DNA",
       "id": "tp_geneticsBtn",
       "title": "Genetics and DNA — how traits pass from parents to children, the double helix and the genetic code, the reading of the human genome, and what gene editing can and cannot do yet"
      },
      {
       "label": "Microbes",
       "id": "tp_microbesBtn",
       "title": "Microbes — the living world too small to see: bacteria, archaea, fungi and viruses, the oxygen they made, the germ theory and antibiotics, and the microbes that live in us"
      },
      {
       "label": "Plants",
       "id": "tp_plantsBtn",
       "title": "Plants — how plants came ashore and remade the land, how a leaf makes food from light, flowers and their pollinators, and the fungi at every root"
      },
      {
       "label": "Soil: The Living Skin of the Land",
       "id": "tp_livingsoilBtn",
       "title": "Soil: The Living Skin of the Land — the most crowded place on Earth is under our feet"
      },
      {
       "label": "Insects",
       "id": "tp_insectsBtn",
       "title": "Insects — how an insect's body, senses and wings work, the change inside the pupa, the colony and the honeybee's dance, pollination, and the monarch's road to Mexico"
      },
      {
       "label": "Birds",
       "id": "tp_birdsBtn",
       "title": "Birds — the living dinosaurs: feathers and flight, migration, how a young bird learns its song, the minds of crows and parrots, and Canada's birds through the year"
      },
      {
       "label": "Evolution",
       "id": "tp_evolutionBtn",
       "title": "Evolution — the theory and the evidence for it, how it works, the history of life, the arguments and the misuses, and the common objections answered"
      },
      {
       "label": "Dinosaurs",
       "id": "tp_dinosaursBtn",
       "title": "Dinosaurs — what makes a dinosaur, how a bone turns to stone and is found, Alberta's great finds, the feathers that tied them to birds, and the end of their age"
      },
      {
       "label": "The Five Great Dyings, and Whether a Sixth Has Begun",
       "id": "tp_greatdyingsBtn",
       "title": "The Five Great Dyings, and Whether a Sixth Has Begun — when most of life has died, and what is happening now"
      },
      {
       "label": "Human Origins",
       "id": "tp_humanoriginsBtn",
       "title": "Human Origins — what fossils and genes tell us about the road from the apes to us, and a proper answer to the stoned ape idea"
      },
      {
       "label": "The Animal in Us",
       "id": "tp_animalBtn",
       "title": "The Animal in Us — what the long field studies of animals show about rank, friendship, family, courtship, play and grief, set beside human life and weighed against what only people do"
      },
      {
       "label": "Ecology &amp; the Living Planet",
       "id": "tp_ecologyBtn",
       "title": "Ecology and the Living Planet — how living things and their surroundings fit together, the variety of life, the extinction now under way, and the arguments about it"
      },
      {
       "label": "The Oceans",
       "id": "tp_oceansBtn",
       "title": "The Oceans — how the seas formed, their currents and tides, the life in them from plankton to whales, the deep sea, and what a warming world is doing to them"
      },
      {
       "label": "The Great Ocean Conveyor",
       "id": "tp_oceanconveyorBtn",
       "title": "The Great Ocean Conveyor — the slow river in the sea that carries warmth from the tropics to the north"
      },
      {
       "label": "Rivers in the Sky",
       "id": "tp_skyriversBtn",
       "title": "Rivers in the Sky — the streams of vapour that bring the great rains"
      },
      {
       "label": "Geology &amp; Deep Time",
       "id": "tp_geologyBtn",
       "title": "Geology and Deep Time — how the continents move, what rocks are and how their ages are measured, the long history of the Earth, and the ice that shaped Ontario"
      },
      {
       "label": "Climate Change",
       "id": "tp_climatechangeBtn",
       "title": "Climate Change — how it works and how we know, what is expected next, what it means for the world and for Canada, the disputes, and what is being done"
      },
      {
       "label": "The Story of Medicine",
       "id": "tp_medicinehistoryBtn",
       "title": "The Story of Medicine — how healers learned what helps and what harms, from the papyri of Egypt and Hippocrates to vaccines, anaesthesia, antibiotics and insulin"
      },
      {
       "label": "Engineering",
       "id": "tp_engineeringBtn",
       "title": "Engineering — how engineers think and what they have built, from the pyramids to the St. Lawrence Seaway, the failures that taught the most, and the water and power a city lives on"
      },
      {
       "label": "Computing &amp; the Internet",
       "id": "tp_computingBtn",
       "title": "Computing and the Internet — how computers, networks and software actually work, and how to stay safe on them"
      },
      {
       "label": "Artificial Intelligence",
       "id": "tp_aiBtn",
       "title": "Artificial Intelligence — the history and the technology from the 1950s to the systems of the 2020s"
      },
      {
       "label": "The History of Science",
       "id": "tp_historyscienceBtn",
       "title": "The History of Science — how the sciences came to know what they know, from Babylon and Athens to the atomic century"
      },
      {
       "label": "The Missing Antimatter",
       "id": "tp_antimatterBtn",
       "title": "The Missing Antimatter — why the universe is made of matter when the Big Bang should have made equal antimatter"
      },
      {
       "label": "The Arrow of Time and Entropy",
       "id": "tp_arrowtimeBtn",
       "title": "The Arrow of Time and Entropy — why time seems to run one way, and what entropy has to do with it"
      },
      {
       "label": "How One Cell Becomes a Person",
       "id": "tp_becomingBtn",
       "title": "How One Cell Becomes a Person — a single cell a tenth of a millimetre across becomes a body of tens of trillions of cells of hundreds of kinds, each in its place, with no blueprint and no builder. How it happens"
      },
      {
       "label": "Cancer: What It Is",
       "id": "tp_cancerBtn",
       "title": "Cancer: What It Is — what happens inside a cell when cancer begins, where the damage comes from, how it is found and treated, and what is claimed about it"
      },
      {
       "label": "Cloning, and What Dolly the Sheep Taught",
       "id": "tp_cloningBtn",
       "title": "Cloning, and What Dolly the Sheep Taught — a clone is simply an organism genetically identical to another, and nature is full of them. Aphids, aspen groves and identical twins, the McIntosh apple and every grafted tree, Cavendish bananas and Pinot Noir, Spemann's fantastical experiment and Gurdon's frogs, how nuclear transfer works and why it so often fails, Dolly and cell 6LL3, her lambs, her arthritis and her clone sisters, bans and declarations, Brave New World and Never Let Me Go, the cloned zoo from Cumulina to the Shanghai monkeys, cloning a pet, the Hwang fraud, cloned human embryos, the frozen zoo, the bucardo that lived for minutes, polo ponies, what a clone is not, and what Dolly taught"
      },
      {
       "label": "How a Cell Reads Its DNA",
       "id": "tp_dnareadBtn",
       "title": "How a Cell Reads Its DNA — the genetic code as an information system. Schrödinger's code-script, Crick's central dogma, Gamow's diamonds and the RNA Tie Club, UUU and phenylalanine, a code that is one in a million, copying three billion letters with a few mistakes, the lac operon's switch, genes in pieces and a fly gene with thirty-eight thousand forms, the ribosome as an RNA machine, Anfinsen's refolding enzyme and AlphaFold, transcription factors and two metres of DNA in a nucleus, junk DNA and the onion test, ENCODE's eighty per cent, noise in two colours, Lindahl's decaying DNA and the repair systems, seven hundred and fifty megabytes, a third pair of letters, a recoded bacterium, Shakespeare in DNA, a galloping horse in E. coli, and the RNA world"
      },
      {
       "label": "Quantum Entanglement - The Connection Einstein Called Spooky",
       "id": "tp_entangleBtn",
       "title": "Quantum Entanglement - The Connection Einstein Called Spooky — the connection between particles that Einstein called spooky"
      },
      {
       "label": "Epigenetics: What Experience Writes on Top of Genes",
       "id": "tp_epigeneticsBtn",
       "title": "Epigenetics: What Experience Writes on Top of Genes — almost every cell carries the same DNA, yet a neuron is not a liver cell. One genome and many cells, Waddington's word, methyl marks and imprinting, ligers and tigons, histone spools, the calico cat and her clone, Lamarck's ghost and Weismann's mice, royal jelly and the queen bee, yellow and brown agouti mice, the licking rats of McGill, plants that remember winter and Linnaeus's monster, the Hunger Winter, the harvests of Överkalix, worms that remember and mice that fear a smell, the great erasure, epigenetic clocks and partial reprogramming, cancer drugs, the hype and the question of inherited trauma, and what experience writes in pencil"
      },
      {
       "label": "The Field: In Physics, in Life and in the Traditions",
       "id": "tp_fieldideaBtn",
       "title": "The Field: In Physics, in Life and in the Traditions — one word, three ideas, kept distinct. Newton's unease about action at a distance, Faraday's iron filings and lines of force, Maxwell's equations and light as a wave, the ether that vanished, gravity as the geometry of spacetime and Einstein's unfinished unified field, Wilczek's Grid, whether fields are real, Driesch's sea urchins and Spemann's organizer, Wolpert's French flag, Burr's fields of life, Levin's two-headed worms and the electric face, Sheldrake's morphic resonance and the book for burning, the brain's own field and field theories of consciousness, qi, prana, pneuma, mana and orenda, Brahman, the Tao and the One, Schrödinger and Bohm, quantum healing and quantum flapdoodle, and Emily Rosa's test of therapeutic touch"
      },
      {
       "label": "Fractals: The Geometry of Roughness",
       "id": "tp_fractalsBtn",
       "title": "Fractals: The Geometry of Roughness — the geometry of coastlines, lungs and lightning. Clouds that are not spheres, Richardson's disputed borders and Canada's 243,000 kilometres of coast, the Koch snowflake and fractional dimensions, Norway against Britain, Peano's space-filling curve, Weierstrass's monsters and Hermite's horror, Brownian paths, twenty-three generations of airways, Kleiber's three-quarter law and fractal blood vessels, Leonardo's rule for trees and Horton's rivers, Lichtenberg figures and diffusion-limited aggregation, the Mandelbrot set, Hokusai's wave, Pollock's disputed drips, Ba-ila villages, Vol Libre and the Genesis planet, a fractal antenna, cotton prices and fat tails, the fractal heartbeat, sandpiles at the edge, and the limits of the idea"
      },
      {
       "label": "Gene Editing and the Power to Rewrite a Seed",
       "id": "tp_geneeditingBtn",
       "title": "Gene Editing and the Power to Rewrite a Seed — every tool for editing genes began with a discovery about bacteria. Restriction enzymes and the first recombinant DNA, insulin made in bacteria, the pause at Asilomar, knockout mice, zinc fingers and TALENs, how CRISPR cuts and where it errs, base editing and Alyssa's leukaemia, prime editing and epigenome editing, the first CRISPR medicine and who can afford it, edited tomatoes, hornless cattle and different rules, the germline line and the laws that forbid crossing it, the edited babies in Shenzhen, what heritable editing would be for, gene drives against malaria, the patent war and the Nobel, editing in research, industry and conservation, access and governance, and the harder questions still open"
      },
      {
       "label": "The Immune System's Library",
       "id": "tp_immunelibBtn",
       "title": "The Immune System's Library — how a body recognizes what it has never met. Ehrlich's side chains against Pauling's templates, Burnet's clonal selection, Tonegawa's cut-and-join genes and a jumping gene domesticated, the Y-shaped antibody and its classes, Miller's thymus and the AIRE rehearsal, tolerance and its Nobel, evolution in germinal centres, Thucydides, Panum in the Faroes and 1918 antibodies ninety years on, T cells reading fragments on a noticeboard, Janeway's prediction and the Toll receptors, Steinman's dendritic cells and his posthumous prize, Montagu, Onesimus and Jenner, a mother's library across the placenta and in milk, Köhler and Milstein's unpatented antibodies, checkpoint drugs, allergy and old friends, the LEAP peanut trial, lamprey and bacterial libraries, camel nanobodies, sequencing a repertoire, and a library that ages"
      },
      {
       "label": "Information as Something Physical",
       "id": "tp_infophysicalBtn",
       "title": "Information as Something Physical — shannon measured information by counting surprise, and von Neumann told him to call it entropy. Bits and the coin flip, Maxwell's demon at the door and Szilard's one-molecule engine, Landauer's cost of forgetting and Bennett's solution, a glass bead in a laser trap measuring the limit, how far real chips sit above it, data centres and their cooling, reversible and quantum computing, Bekenstein and Hawking and the entropy of a horizon, the holographic principle, the information paradox and a conceded bet, it from bit and the universe as computation, deriving quantum theory from information, the genetic code and what Shannon left out, Schrödinger's question, Kolmogorov complexity, how much information exists, media that fail, and what has actually been established"
      },
      {
       "label": "Why There Are Laws of Nature at All",
       "id": "tp_lawsnatureBtn",
       "title": "Why There Are Laws of Nature at All — why the world is orderly at all, and the different answers to what a law of nature is"
      },
      {
       "label": "Light: What It Is, and Why It Stands for the Source",
       "id": "tp_lightBtn",
       "title": "Light: What It Is, and Why It Stands for the Source — what light is to a physicist, and why so many traditions have used it to speak of the source"
      },
      {
       "label": "Beginnings of Mathematics",
       "id": "tp_mathbeginBtn",
       "title": "Beginnings of Mathematics — where counting, zero and proof came from. Babies surprised by a missing doll and newborns matching sounds to numbers, lions judging rivals by their roars and bees treating nothing as less than one, the Mundurukú and the number line, children who know one before two, the Lebombo and Ishango bones, the Oksapmin's twenty-seven body points, twenties in French and the Kaktovik numerals of Alaska, eleven as one left over, shepherds' yan tan tethera, pebbles, tally sticks and wampum, Plimpton 322 and the Babylonian square root of two, the scribe Ahmes, counting rods and Zu Chongzhi's pi, the Bakhshali dots and the zero at Gwalior, the Maya shell, Florence's ban on the new numerals, and proofs from Greece to Kerala"
      },
      {
       "label": "Why Mathematics Describes the Universe",
       "id": "tp_mathworldBtn",
       "title": "Why Mathematics Describes the Universe — wigner's essay of 1960 and the miracle he could not explain. Complex numbers waiting for quantum mechanics, curved geometry waiting for relativity, Dirac's equation implying a particle nobody had seen, the Pythagoreans and Galileo's book of nature, Kepler's solids and his best and worst work, Tegmark's mathematical universe and Hamming's reply, Platonism and Benacerraf's problem, formalism, intuitionism and nominalism, arguments for discovery and for invention, Gödel and Cohen on questions with no answer, mathematics already waiting and mathematics built to order, the hierarchy of success and the models that failed in 2008, the constants nothing predicts and fine tuning, the number sense and mathematics from metaphor, convergence and divergence across cultures, beauty as a guide and the case against it, machines that prove and suggest, Hardy's useless number theory, why counting works on apples, and a question worth keeping open"
      },
      {
       "label": "What Matter Is Made Of",
       "id": "tp_matterBtn",
       "title": "What Matter Is Made Of — fields, particles and the strangeness underneath. Democritus and Kanada, Dalton's atoms and Perrin's proof, Rutherford's radioactivity at McGill and the gold foil in Manchester, Chadwick's neutron and the particle zoo, quarks and Richard Taylor from Medicine Hat, confinement and asymptotic freedom, the proton whose mass is mostly energy, the Higgs field and 4 July 2012, particles as ripples in fields, Dirac's antimatter and PET scans, the Standard Model's trillion-to-one precision, neutrinos changing type under Sudbury, antihydrogen falling down, Zwicky and Vera Rubin's dark matter, electrons through two slits, Pauli's exclusion principle and why tables are solid, neutron stars and condensates, more is different, and the questions still open"
      },
      {
       "label": "Networks: The Shapes That Connect Everything",
       "id": "tp_networksBtn",
       "title": "Networks: The Shapes That Connect Everything — why the same shapes run brains, cities, ecosystems and the internet. Euler's bridges and Erdős's random graphs, Karinthy's chains and Milgram's letters, three and a half degrees on Facebook, Watts and Strogatz's small worlds and Kevin Bacon, hubs and the rich getting richer, how common hubs really are, Granovetter's weak ties tested on twenty million users, why your friends have more friends and flu found two weeks early, obesity, happiness and the contagion debate, complex contagion, superspreaders and flight networks, connectomes from the worm to the fly, Paine's starfish and British Columbia's sea otters, city scaling and Jane Jacobs, the 2003 blackout across Ontario, network medicine, the Medici, and PageRank"
      },
      {
       "label": "Stranger Than It Looks",
       "id": "tp_oddphysicsBtn",
       "title": "Stranger Than It Looks — puzzles of the physical world that turn out to have surprising answers"
      },
      {
       "label": "Patterns in Nature",
       "id": "tp_patternsnatureBtn",
       "title": "Patterns in Nature — the same shapes recur because the same constraints recur. D'Arcy Thompson's thousand pages, Turing's only paper in biology and the angelfish that confirmed it, the golden angle and the oil drops that reproduced it, Murray's law and Leonardo's rule for trees, rivers, lungs and twenty-three branchings, the honeycomb conjecture proved in 1999, basalt columns and cracked mud, Plateau's blind experiments and the Beijing aquatics centre, dunes on Earth and Mars, patterned ground and cloud streets, Mandelbrot's coastline, Kleiber's law and the argument over the exponent, forces that fold an embryo, bone along its stress lines, Zipf, Benford and the V-1s over London, termite mounds and starlings watching seven neighbours, hare and lynx in the fur records, ice wedges and string bogs, and the unity of constraint rather than design"
      },
      {
       "label": "Prime Numbers: The Atoms of Arithmetic",
       "id": "tp_primesBtn",
       "title": "Prime Numbers: The Atoms of Arithmetic — why primes keep turning up in mathematics, physics and nature. Euclid's proof that they never end, the sieve of Eratosthenes, a teenage Gauss's density rule, Riemann's eight pages and the million-dollar line, Goldbach's letter, Zhang's seventy million and the Polymath 246, cicadas of thirteen and seventeen years and the 2024 double brood, Montgomery and Dyson at tea, energy levels of uranium, Ulam's doodled spiral, Chebyshev's bias, Green and Tao's progressions, RSA and the secret British version, Shor's threat and post-quantum standards, forty-one million digits on rented graphics chips, PRIMES is in P, Contact's prime signal, Messiaen's prime rhythms, Ramanujan, and Hardy's useless mathematics made useful"
      },
      {
       "label": "When the Earth Moves",
       "id": "tp_quakesBtn",
       "title": "When the Earth Moves — the eruptions and earthquakes that people lived through and wrote down"
      },
      {
       "label": "Quantum Biology: Where Quantum Effects Show Up in Life",
       "id": "tp_quantumbioBtn",
       "title": "Quantum Biology: Where Quantum Effects Show Up in Life — where quantum effects turn up in living things, from leaves to birds' compasses"
      },
      {
       "label": "Quantum Tunnelling: How the Sun Shines at All",
       "id": "tp_tunnellingBtn",
       "title": "Quantum Tunnelling: How the Sun Shines at All — how the Sun burns and microscopes see atoms"
      },
      {
       "label": "Superfluid Helium: A Liquid That Climbs Walls",
       "id": "tp_superfluidBtn",
       "title": "Superfluid Helium: A Liquid That Climbs Walls — the liquid found in Moscow and Toronto at once"
      },
      {
       "label": "Time Crystals",
       "id": "tp_timecrystalsBtn",
       "title": "Time Crystals — matter that ticks in its own rhythm"
      },
      {
       "label": "Sonoluminescence: Bubbles That Flash With Light",
       "id": "tp_sonolumBtn",
       "title": "Sonoluminescence: Bubbles That Flash With Light — sound that makes light, and the snapping shrimp"
      },
      {
       "label": "Colder Than Absolute Zero, Sort Of",
       "id": "tp_negtempBtn",
       "title": "Colder Than Absolute Zero, Sort Of — hotter than infinitely hot"
      },
      {
       "label": "Superconductors and the Room-Temperature Hunt",
       "id": "tp_superconductBtn",
       "title": "Superconductors and the Room-Temperature Hunt — zero resistance, floating magnets and the hunt for warmth"
      },
      {
       "label": "Antimatter in Hospitals and Bananas",
       "id": "tp_antimatterlifeBtn",
       "title": "Antimatter in Hospitals and Bananas — PET scanners, bananas and anti-atoms"
      },
      {
       "label": "The Double-Slit Experiment",
       "id": "tp_doubleslitBtn",
       "title": "The Double-Slit Experiment — one particle, two slits and the pattern that should not be"
      },
      {
       "label": "The Higgs Field and Where Mass Comes From",
       "id": "tp_higgsBtn",
       "title": "The Higgs Field and Where Mass Comes From — the field that gives particles their mass"
      },
      {
       "label": "Why Glass Is Not a Slow Liquid",
       "id": "tp_glassliquidBtn",
       "title": "Why Glass Is Not a Slow Liquid — the cathedral windows myth and what glass really is"
      },
      {
       "label": "Ice: The Strange Solid That Floats",
       "id": "tp_icefloatsBtn",
       "title": "Ice: The Strange Solid That Floats — the solid lighter than its liquid, and its many forms"
      },
      {
       "label": "Friction: The Everyday Force Nobody Fully Understands",
       "id": "tp_frictionBtn",
       "title": "Friction: The Everyday Force Nobody Fully Understands — the everyday force still not fully explained"
      },
      {
       "label": "Turbulence: The Last Unsolved Problem of Classical Physics",
       "id": "tp_turbulenceBtn",
       "title": "Turbulence: The Last Unsolved Problem of Classical Physics — eddies within eddies and a million-dollar puzzle"
      },
      {
       "label": "Lasers: Light Marching in Step",
       "id": "tp_lasersBtn",
       "title": "Lasers: Light Marching in Step — light marching in step, from a ruby to attoseconds"
      },
      {
       "label": "The Speed of Light and What 'At the Same Time' Means",
       "id": "tp_simultaneityBtn",
       "title": "The Speed of Light and What 'At the Same Time' Means — why same time depends on who is watching"
      },
      {
       "label": "Robots",
       "id": "tp_robotsBtn",
       "title": "Robots — machines that sense, decide and move"
      },
      {
       "label": "Stem Cells: The Body's Reserve of Beginnings",
       "id": "tp_stemcellsBtn",
       "title": "Stem Cells: The Body's Reserve of Beginnings — a few cells in every body remain unspecialized, able to renew themselves and make the specialists. Two powers and the ladder of potency, Till and McCulloch's lumps on a spleen in Toronto, two hundred billion blood cells a day, carbon from bomb tests dating the body's cells, the first marrow transplants, donor registries and cord blood, embryonic stem cells and the embryo question, Gurdon's frogs and Yamanaka's four factors, the gut renewed every few days and the debate over new neurons, mini-guts and mini-brains, grown bladders, corrected skin and the windpipe scandal, retinal cells, dopamine neurons and insulin cells, cancer stem cells, clinics that sell hope, ageing stem cells, planarians and meristems, and beginnings kept in reserve"
      },
      {
       "label": "Why We Have Chins",
       "id": "tp_chinsBtn",
       "title": "Why We Have Chins — the feature only we have, and nobody can explain"
      },
      {
       "label": "Brown Fat and Body Heat",
       "id": "tp_brownfatBtn",
       "title": "Brown Fat and Body Heat — shivering, and the fat that burns for warmth"
      },
      {
       "label": "Why Fingers Wrinkle in Water",
       "id": "tp_wrinklefingersBtn",
       "title": "Why Fingers Wrinkle in Water — nerves, not soaking, and maybe a better grip"
      },
      {
       "label": "Goosebumps",
       "id": "tp_goosebumpsBtn",
       "title": "Goosebumps — a leftover of fur that found new work"
      },
      {
       "label": "Earworms",
       "id": "tp_earwormsBtn",
       "title": "Earworms — why a tune loops, and what helps it stop"
      },
      {
       "label": "Why Time Speeds Up with Age",
       "id": "tp_timeageBtn",
       "title": "Why Time Speeds Up with Age — memory, novelty and the shrinking year"
      },
      {
       "label": "Face Blindness and Super-Recognisers",
       "id": "tp_faceblindBtn",
       "title": "Face Blindness and Super-Recognisers — the two ends of reading a face",
       "also": [
        "recognizers"
       ]
      },
      {
       "label": "Seasickness and the Inner Ear",
       "id": "tp_seasickBtn",
       "title": "Seasickness and the Inner Ear — the inner ear and a conflict of senses"
      },
      {
       "label": "The Vagus Nerve",
       "id": "tp_vagusBtn",
       "title": "The Vagus Nerve — a wandering nerve, fact and fashion"
      },
      {
       "label": "The Brain in Your Gut",
       "id": "tp_secondbrainBtn",
       "title": "The Brain in Your Gut — the nerves in your belly that run things by themselves"
      },
      {
       "label": "Why We Cry Emotional Tears",
       "id": "tp_tearsBtn",
       "title": "Why We Cry Emotional Tears — a message to the people around us"
      },
      {
       "label": "Why Onions Make You Cry",
       "id": "tp_oniontearsBtn",
       "title": "Why Onions Make You Cry — a plant's alarm system, and the cook who sets it off"
      },
      {
       "label": "Soap",
       "id": "tp_soaptabBtn",
       "title": "Soap — the most successful medicine ever made"
      },
      {
       "label": "The Placenta",
       "id": "tp_placentaBtn",
       "title": "The Placenta — the organ built with a virus's gene"
      },
      {
       "label": "Left-Handedness",
       "id": "tp_lefthandedBtn",
       "title": "Left-Handedness — one in ten, the myths and the edge in a fight"
      },
      {
       "label": "Born to Run Far",
       "id": "tp_endurancerunBtn",
       "title": "Born to Run Far — springs, sweat and running animals down"
      },
      {
       "label": "The Life on Our Skin",
       "id": "tp_skinmicrobesBtn",
       "title": "The Life on Our Skin — the bacteria, fungi and mites we carry"
      },
      {
       "label": "Scars and How the Body Patches Itself",
       "id": "tp_scarsBtn",
       "title": "Scars and How the Body Patches Itself — how a wound closes, and healing without a mark"
      },
      {
       "label": "Fever",
       "id": "tp_feverBtn",
       "title": "Fever — a thermostat turned up on purpose"
      },
      {
       "label": "The Appendix and Other Useless Parts",
       "id": "tp_appendixBtn",
       "title": "The Appendix and Other Useless Parts — parts once called useless, and their jobs"
      },
      {
       "label": "Body Parts Named Late",
       "id": "tp_latefoundBtn",
       "title": "Body Parts Named Late — the mesentery, the interstitium, the brain's lymphatic drains, the knee's anterolateral ligament and the tubarial glands, and how a body part hides in plain sight"
      },
      {
       "label": "The Dreams Everyone Has",
       "id": "tp_commondreamsBtn",
       "title": "The Dreams Everyone Has — chased, falling, losing teeth, flying"
      },
      {
       "label": "The Human Voice",
       "id": "tp_humanvoiceBtn",
       "title": "The Human Voice — two folds of tissue and a personality"
      },
      {
       "label": "Smell and Memory",
       "id": "tp_smellmemoryBtn",
       "title": "Smell and Memory — the short road from the nose to the past"
      },
      {
       "label": "The Strangers Inside Us",
       "id": "tp_strangersBtn",
       "title": "The Strangers Inside Us — the ancient viruses written into human genes, the one that made the placenta possible, the cells that pass between mother and child and stay for life, people made of two people, borrowed genes, and the bacteria that became part of every cell"
      },
      {
       "label": "Synchrony: Things That Fall Into Step",
       "id": "tp_synchronyBtn",
       "title": "Synchrony: Things That Fall Into Step — huygens in bed with two clocks on a beam, and an odd kind of sympathy. Fireflies flashing in unison and two centuries of denial, Buck's resetting mechanism and the proof that pulse-coupled oscillators must synchronize, the Kuramoto model and the threshold where order appears, chimera states, the pacemaker that leads and the fibrillation that loses it, the Millennium Bridge and the crowd that pushed it, rhythmic applause and what moving together does to people, two brains at once and bodies that align, nested clocks and brain rhythms gone wrong, mast years, cicadas and coral spawning, the reaction journals rejected, quorum sensing, beat keeping and a dancing cockatoo, the grid and network time, menstrual synchrony and claims that did not hold, drill and the crush, living against the clock, and why falling into step is the easiest thing in the world"
      },
      {
       "label": "The Vacuum: Empty Space That Isn't Empty",
       "id": "tp_vacuumBtn",
       "title": "The Vacuum: Empty Space That Isn't Empty — why empty space turns out to be full"
      },
      {
       "label": "Craftsmen Who Outpaced Science - Stradivari, Damascus Steel and Roman Concrete",
       "id": "tp_craftscienceBtn",
       "title": "Craftsmen Who Outpaced Science - Stradivari, Damascus Steel and Roman Concrete — violins from Cremona that players still prize three centuries later, sword steel with patterns like flowing water and nanostructures inside it, Roman harbours that grew stronger in the sea, and the glassmakers, potters and ironworkers whose secrets scientists are still unpicking"
      },
      {
       "label": "The Mathematicians of India - Zero, Infinity and the Numbers the World Uses",
       "id": "tp_indianmathBtn",
       "title": "The Mathematicians of India - Zero, Infinity and the Numbers the World Uses — the ten digits used everywhere on Earth, zero treated as a number with rules of its own, infinite series found in Kerala centuries before Newton, and the long line of Indian mathematicians from the altar-builders of the Vedas to a Fields medallist born in Hamilton, Ontario"
      },
      {
       "label": "Rogue Waves and the Sea's Surprises",
       "id": "tp_roguewavesBtn",
       "title": "Rogue Waves and the Sea's Surprises — walls of water twice the height of the waves around them, long dismissed as sailors' tales until one struck an oil platform in 1995, together with tidal bores, whirlpools and the sudden waves that come out of a calm sea"
      },
      {
       "label": "Volcanic Lightning and Storms Made by Fire",
       "id": "tp_volclightningBtn",
       "title": "Volcanic Lightning and Storms Made by Fire — lightning that forks through the ash of an erupting volcano, the record storm of Hunga Tonga, the sparks that may have helped start life, and the thunderstorms that Canadian wildfires build for themselves"
      },
      {
       "label": "The Little Ice Age",
       "id": "tp_littleiceageBtn",
       "title": "The Little Ice Age — frost fairs, glaciers and a century of crisis"
      },
      {
       "label": "Hoodoos and the Shaping Forces",
       "id": "tp_hoodoosBtn",
       "title": "Hoodoos and the Shaping Forces — caps of stone, frost and Writing-on-Stone"
      },
      {
       "label": "Frost Quakes",
       "id": "tp_frostquakesBtn",
       "title": "Frost Quakes — booms in the night as wet ground freezes"
      },
      {
       "label": "Singing Sand Dunes",
       "id": "tp_singingdunesBtn",
       "title": "Singing Sand Dunes — sand that hums like an engine"
      },
      {
       "label": "Fairy Circles",
       "id": "tp_fairycirclesBtn",
       "title": "Fairy Circles — termites or thirsty grass"
      },
      {
       "label": "The Sailing Stones of Death Valley",
       "id": "tp_sailingstonesBtn",
       "title": "The Sailing Stones of Death Valley — rocks moved by windowpane ice"
      },
      {
       "label": "Sahara Dust and the Amazon",
       "id": "tp_saharadustBtn",
       "title": "Sahara Dust and the Amazon — a desert feeding a rainforest"
      },
      {
       "label": "Rivers That Jump and Lakes That Vanish",
       "id": "tp_riverjumpBtn",
       "title": "Rivers That Jump and Lakes That Vanish — avulsions, river piracy and a lake down a mine"
      },
      {
       "label": "Ice Volcanoes and Brinicles",
       "id": "tp_briniclesBtn",
       "title": "Ice Volcanoes and Brinicles — ice cones on Great Lakes shores and icicles of death"
      },
      {
       "label": "Lightning That Goes Up",
       "id": "tp_upwardlightningBtn",
       "title": "Lightning That Goes Up — bolts from towers, sprites and gamma rays"
      },
      {
       "label": "Sinkholes and Hollow Ground",
       "id": "tp_karstBtn",
       "title": "Sinkholes and Hollow Ground — caves, disappearing rivers and sinkholes"
      },
      {
       "label": "Permafrost",
       "id": "tp_permafrostBtn",
       "title": "Permafrost — frozen ground, its carbon and its thaw"
      },
      {
       "label": "Glacial Lake Outbursts",
       "id": "tp_glofBtn",
       "title": "Glacial Lake Outbursts — ice-dammed lakes that let go, and Canada's shrinking glaciers"
      },
      {
       "label": "The Great Oxidation",
       "id": "tp_greatoxidationBtn",
       "title": "The Great Oxidation — how microbes rusted the seas and made the air"
      },
      {
       "label": "Snowball Earth",
       "id": "tp_snowballearthBtn",
       "title": "Snowball Earth — ice at the equator, and the thaw"
      },
      {
       "label": "The Carrington Event",
       "id": "tp_carringtonBtn",
       "title": "The Carrington Event — the solar storm of 1859 and today's grid"
      },
      {
       "label": "The Inner Core",
       "id": "tp_innercoreBtn",
       "title": "The Inner Core — a solid iron heart that turns at its own pace"
      },
      {
       "label": "Supervolcanoes",
       "id": "tp_supervolcanoBtn",
       "title": "Supervolcanoes — Yellowstone, Toba and volcanic winters"
      },
      {
       "label": "Methane Seeps and the Ice That Burns",
       "id": "tp_hydratesBtn",
       "title": "Methane Seeps and the Ice That Burns — fire ice, cold seeps and the climate"
      },
      {
       "label": "The Natural Nuclear Reactors of Oklo",
       "id": "tp_okloBtn",
       "title": "The Natural Nuclear Reactors of Oklo — a uranium vein that became a reactor"
      },
      {
       "label": "The Niagara Escarpment",
       "id": "tp_escarpmentBtn",
       "title": "The Niagara Escarpment — a sea-floor cliff across Ontario"
      },
      {
       "label": "The Canadian Shield",
       "id": "tp_canshieldBtn",
       "title": "The Canadian Shield — the oldest rock, Sudbury's crater and the land of lakes"
      },
      {
       "label": "Weather Lore - The Sayings That Are Right and the Ones That Are Wrong",
       "id": "tp_weatherloreBtn",
       "title": "Weather Lore - The Sayings That Are Right and the Ones That Are Wrong — red sky at night, a ring around the moon, swallows flying low, a groundhog's shadow and a woolly bear's stripes"
      },
      {
       "label": "The Smell of Rain",
       "id": "tp_petrichortabBtn",
       "title": "The Smell of Rain — why the first drops on dry ground smell so good"
      },
      {
       "label": "The Things Nobody Notices",
       "id": "tp_smallthingsBtn",
       "title": "The Things Nobody Notices — the stories behind ordinary objects"
      },
      {
       "label": "The Battery",
       "id": "tp_batteryBtn",
       "title": "The Battery — Volta's pile to Lewis Urry and lithium"
      },
      {
       "label": "Typefaces",
       "id": "tp_typefacesBtn",
       "title": "Typefaces — Garamond, Helvetica and Comic Sans"
      },
      {
       "label": "The QWERTY Keyboard",
       "id": "tp_qwertyBtn",
       "title": "The QWERTY Keyboard — Sholes, Dvorak and the fable of the keys"
      },
      {
       "label": "Where Emoji Came From",
       "id": "tp_emojiBtn",
       "title": "Where Emoji Came From — a heart on a pager and Kurita's 176"
      },
      {
       "label": "Salt, and the Taxes on It",
       "id": "tp_saltBtn",
       "title": "Salt, and the Taxes on It — the gabelle, Gandhi's march and Goderich"
      },
      {
       "label": "How Chili Peppers Conquered the World",
       "id": "tp_chiliesBtn",
       "title": "How Chili Peppers Conquered the World — Columbus's wrong pepper and the burn"
      },
      {
       "label": "The Potato",
       "id": "tp_potatoBtn",
       "title": "The Potato — the Andes, Parmentier and the famine"
      },
      {
       "label": "The Banana We Lost",
       "id": "tp_grosmichelBtn",
       "title": "The Banana We Lost — the banana your great-grandparents ate has gone from the shops, and the one that took its place is in the same danger"
      },
      {
       "label": "Maple Syrup and the Great Heist",
       "id": "tp_mapleheistBtn",
       "title": "Maple Syrup and the Great Heist — forty litres of sap and the stolen reserve"
      },
      {
       "label": "Sand: The Resource Running Out",
       "id": "tp_sandBtn",
       "title": "Sand: The Resource Running Out — what sand is, why desert sand will not do, concrete, glass and chips, land built from the sea, hollowed rivers and sand mafias, Ontario's pits and quarries, and what comes next"
      },
      {
       "label": "Measuring the World",
       "id": "tp_measuresBtn",
       "title": "Measuring the World — where the units of daily life came from"
      },
      {
       "label": "The Internet as a Planetary Nervous System",
       "id": "tp_netnervesBtn",
       "title": "The Internet as a Planetary Nervous System — since the telegraph, people have called the network a nerve. Hawthorne's great nerve and Tesla's huge brain, McLuhan's extended nervous system, the noosphere and Wells's world brain, eighty-six billion neurons against billions of devices, small worlds and hubs, earthquake alerts from phones and tweets, Google Flu Trends, the flash crash, routing around damage, the Facebook and CrowdStrike outages, the Wayback Machine and the right to be forgotten, the internet's daily sleep, Galton's ox and Foldit, false news spreading faster than true, the energy appetite of data centres, where the comparison breaks down, who governs the nerves, satellites in low orbit, Global Forest Watch, Argo floats and SmartICE on the Arctic sea ice"
      }
     ]
    },
    {
     "g": "hw",
     "label": "How We Work",
     "collapsed": true,
     "items": [
      {
       "label": "The Body's Alarm",
       "id": "tp_alarmBtn",
       "title": "The Body's Alarm — what fear does to a body in its first second, why it helps for a minute and harms over a year, a false alarm, and the slow breath out that calms it"
      },
      {
       "label": "Feelings in the Body",
       "id": "tp_feelingsBtn",
       "title": "Feelings in the Body — how feelings live in the heart, the gut and the face, why the body reacts before the mind knows what it feels, blushing and crying, and how feelings pass between people"
      },
      {
       "label": "Made for Each Other",
       "id": "tp_togetherBtn",
       "title": "Made for Each Other — why people need people, right down to the body, from loneliness felt as a kind of hunger to touch, a voice on the phone and falling into step, and what a lonely year does to health"
      },
      {
       "label": "Love and Bonding",
       "id": "tp_bondingBtn",
       "title": "Love and Bonding — what love does inside a body"
      },
      {
       "label": "The Brain, Simply",
       "id": "tp_brainsimplyBtn",
       "title": "The Brain, Simply — the brain for an ordinary day"
      },
      {
       "label": "The Senses",
       "id": "tp_sensesBtn",
       "title": "The Senses — how a body takes in the world"
      },
      {
       "label": "Remembering",
       "id": "tp_rememberingBtn",
       "title": "Remembering — how a body keeps the past"
      },
      {
       "label": "Habits",
       "id": "tp_routinesBtn",
       "title": "Habits — how a body learns a routine and runs it without asking"
      },
      {
       "label": "Attention and the Wandering Mind",
       "id": "tp_wanderingBtn",
       "title": "Attention and the Wandering Mind — where the mind goes when no one is steering"
      },
      {
       "label": "Breathing",
       "id": "tp_breathingBtn",
       "title": "Breathing — the one thing a body does all day, mostly without being asked"
      },
      {
       "label": "Moving",
       "id": "tp_movingBtn",
       "title": "Moving — what walking and exercise do inside a body"
      },
      {
       "label": "Sleep and the Body Clock",
       "id": "tp_bodyclockBtn",
       "title": "Sleep and the Body Clock — the clock that runs in every cell"
      },
      {
       "label": "Food and What It Becomes",
       "id": "tp_fuelBtn",
       "title": "Food and What It Becomes — what happens to a meal, from the first smell on"
      },
      {
       "label": "Water, Salt and Warmth",
       "id": "tp_balanceBtn",
       "title": "Water, Salt and Warmth — how a body holds itself steady"
      },
      {
       "label": "The Life Inside Us",
       "id": "tp_lifeinsideBtn",
       "title": "The Life Inside Us — the bacteria that share every body"
      },
      {
       "label": "Healing",
       "id": "tp_healingBtn",
       "title": "Healing — how a body mends itself"
      },
      {
       "label": "Genes and Growing Up",
       "id": "tp_genesgrowingBtn",
       "title": "Genes and Growing Up — what genes decide and what they leave to a life"
      },
      {
       "label": "The Seasons of a Body",
       "id": "tp_bodyseasonsBtn",
       "title": "The Seasons of a Body — a body's life from the peak to old age"
      },
      {
       "label": "The End of a Life",
       "id": "tp_endoflifeBtn",
       "title": "The End of a Life — what a body does in its last days"
      },
      {
       "label": "The Animal in the Mirror",
       "id": "tp_animalmirrorBtn",
       "title": "The Animal in the Mirror — the animal still in a human body"
      },
      {
       "label": "Where Our Energy Comes From",
       "id": "tp_bodyenergyBtn",
       "title": "Where Our Energy Comes From — how a body runs, and what physics means by energy"
      },
      {
       "label": "Rhythms in the Body",
       "id": "tp_rhythmsBtn",
       "title": "Rhythms in the Body — the beats a body keeps"
      },
      {
       "label": "Sunlight and the Body",
       "id": "tp_lightlifeBtn",
       "title": "Sunlight and the Body — what sunlight does in a body"
      },
      {
       "label": "Nature and the Body",
       "id": "tp_naturebodyBtn",
       "title": "Nature and the Body — what time outdoors does inside a body"
      },
      {
       "label": "Contentment in the Body",
       "id": "tp_contentmentBtn",
       "title": "Contentment in the Body — what a body is doing when a person is happy"
      },
      {
       "label": "Being Aware",
       "id": "tp_beingawareBtn",
       "title": "Being Aware — what science knows about being aware, and the question nobody has answered"
      },
      {
       "label": "What We Take",
       "id": "tp_whatwetakeBtn",
       "title": "What We Take — what caffeine, alcohol, sugar and nicotine each do inside a body"
      },
      {
       "label": "Why We Laugh",
       "id": "tp_laughterBtn",
       "title": "Why We Laugh — why most laughing has nothing to do with jokes"
      },
      {
       "label": "Hitting the Wall",
       "id": "tp_hittingwallBtn",
       "title": "Hitting the Wall — what happens when a body runs out of fuel"
      },
      {
       "label": "Déjà Vu",
       "id": "tp_dejavuBtn",
       "title": "Déjà Vu — the sense of having lived this moment before"
      },
      {
       "label": "The Feeling of Being Watched",
       "id": "tp_beingwatchedBtn",
       "title": "The Feeling of Being Watched — why a look can be felt"
      },
      {
       "label": "Finding the Way",
       "id": "tp_wayfindingBtn",
       "title": "Finding the Way — how a body knows where it is"
      },
      {
       "label": "Boredom",
       "id": "tp_boredomBtn",
       "title": "Boredom — what it is, what it does, and why bored time drags"
      },
      {
       "label": "In a Crowd",
       "id": "tp_crowdsBtn",
       "title": "In a Crowd — what a crowd does to the bodies inside it"
      },
      {
       "label": "Disgust",
       "id": "tp_disgustBtn",
       "title": "Disgust — the feeling that guards the mouth"
      },
      {
       "label": "Sighs, Yawns and Hiccups",
       "id": "tp_sighsyawnsBtn",
       "title": "Sighs, Yawns and Hiccups — three small things every body does"
      }
     ]
    },
    {
     "g": "kph",
     "label": "Philosophy",
     "collapsed": true,
     "items": [
      {
       "label": "Philosophy",
       "id": "tp_philosophyBtn",
       "title": "Philosophy — the big questions, the schools, the methods"
      },
      {
       "label": "Western Philosophy",
       "id": "tp_westernBtn",
       "title": "Western Philosophy — the Greeks to the analytic present"
      },
      {
       "label": "Continental Philosophy",
       "id": "tp_continentalBtn",
       "title": "Continental Philosophy — phenomenology, existentialism, critical theory, postmodernism"
      },
      {
       "label": "Existential Philosophy",
       "id": "tp_existentialBtn",
       "title": "Existential Philosophy — freedom, meaning, the absurd"
      },
      {
       "label": "Eastern Philosophy",
       "id": "tp_easternBtn",
       "title": "Eastern Philosophy — the three traditions, what the label hides, and whether it is philosophy at all"
      },
      {
       "label": "Indian Philosophy",
       "id": "tp_indianphilBtn",
       "title": "Indian Philosophy — the six classical schools, how each says we come to know things, and Nagarjuna and the Buddhist logicians"
      },
      {
       "label": "Chinese Philosophy",
       "id": "tp_chinesephilBtn",
       "title": "Chinese Philosophy — the Hundred Schools, the long argument over human nature, the old idea of a cosmos where everything corresponds, and Neo-Confucianism"
      },
      {
       "label": "Japanese Philosophy",
       "id": "tp_japanesephilBtn",
       "title": "Japanese Philosophy — Kukai and Dogen, aesthetics as ethics, and the Kyoto School"
      },
      {
       "label": "African Philosophy",
       "id": "tp_africanphilBtn",
       "title": "African Philosophy — from the Hatata to ubuntu in court"
      },
      {
       "label": "Latin American Philosophy",
       "id": "tp_latamphilBtn",
       "title": "Latin American Philosophy — from the Nahua sages to Borges"
      },
      {
       "label": "Islamic Philosophy",
       "id": "tp_islamicphilBtn",
       "title": "Islamic Philosophy — al-Kindi to Mulla Sadra"
      },
      {
       "label": "Jewish Philosophy",
       "id": "tp_jewishphilBtn",
       "title": "Jewish Philosophy — from Philo to the trial of God"
      },
      {
       "label": "Plato",
       "id": "tp_platoBtn",
       "title": "Plato — the man, the dialogues, the readers"
      },
      {
       "label": "Aristotle",
       "id": "tp_aristotleBtn",
       "title": "Aristotle — from the lagoon to the Lyceum"
      },
      {
       "label": "Plato, Aristotle and the Idea of Potential",
       "id": "tp_platopotentialBtn",
       "title": "Plato, Aristotle and the Idea of Potential — how can anything change at all? Parmenides' denial and Heraclitus' river, Plato's eternal patterns and a world that reaches toward them, the slave boy and the square, the midwife, love as the child of Resource and Poverty, Aristotle's dynamis and energeia, the acorn and the oak, the four causes, the soul as entelechy, the chick embryo, act and potency from Avicenna to Aquinas, Bacon's barren virgins and Molière's sleeping virtue, the homunculus and the return of epigenesis, Driesch's sea urchins, Leibniz and Spinoza, Green and Rankine's potential energy, teleonomy and stem cells, Heisenberg's potentia, powers in philosophy, flourishing and capabilities, and what science kept"
      },
      {
       "label": "Potential",
       "id": "tp_potentialBtn",
       "title": "Potential — what a stone on a cliff, a sequoia seed, a turtle's egg, an algebra and a newborn all hold before anything happens. How physics named potential and how the Art of War described the power of position, why nearly all potential in nature goes unused, the giant folded in a flake of seed, one plant grown into three forms in three gardens, warm sand deciding a turtle's sex, spruce that grows as a mat, bone and wood answering load, Boole's logic waiting eighty years for wires, Hardy's useless primes, the laser and the pack of gum, Michelangelo's figures caught in the stone, the weight of the word on a report card, a baby who could be anyone, and why potential can only be seen after it unfolds"
      },
      {
       "label": "Spinoza",
       "id": "tp_spinozaBtn",
       "title": "Spinoza — God or Nature, and the freedom to think"
      },
      {
       "label": "Nietzsche",
       "id": "tp_nietzscheBtn",
       "title": "Nietzsche — the wanderer, the hammer and the readers"
      },
      {
       "label": "Wittgenstein",
       "id": "tp_wittgensteinBtn",
       "title": "Wittgenstein — the ladder, the builders, the fly-bottle"
      },
      {
       "label": "Free Will",
       "id": "tp_freewillBtn",
       "title": "Free Will — the clockwork world, the button nobody pressed and luck"
      },
      {
       "label": "Philosophy of Language",
       "id": "tp_philanguageBtn",
       "title": "Philosophy of Language — the morning star, Twin Earth and the liar"
      },
      {
       "label": "Philosophy of Time",
       "id": "tp_philtimeBtn",
       "title": "Philosophy of Time — the two series, the grandfather and a universe without time"
      },
      {
       "label": "Philosophy of Technology",
       "id": "tp_philtechBtn",
       "title": "Philosophy of Technology — the hammer, the low bridges and the sleeping policeman"
      },
      {
       "label": "Environmental Philosophy",
       "id": "tp_envphilBtn",
       "title": "Environmental Philosophy — the last person on Earth, the green fire and Hetch Hetchy"
      },
      {
       "label": "Meaning: Where It Comes From in a Universe of Physics",
       "id": "tp_meaningBtn",
       "title": "Meaning: Where It Comes From in a Universe of Physics — where meaning can come from in a universe described by physics"
      },
      {
       "label": "Mind and Matter in Indigenous and Eastern Thought",
       "id": "tp_mindmatterBtn",
       "title": "Mind and Matter in Indigenous and Eastern Thought — how Indigenous and Eastern traditions understand mind and matter as belonging together"
      },
      {
       "label": "Alan Watts — the Man &amp; the Thought",
       "id": "tp_alanwattsBtn",
       "title": "Alan Watts — his life, books and ideas, where they came from, what his critics say, and how he is seen now"
      }
     ]
    },
    {
     "g": "dm",
     "label": "Doubt &amp; Method",
     "collapsed": true,
     "items": [
      {
       "label": "Scientific Scepticism",
       "id": "tp_scepticismBtn",
       "title": "Scientific Scepticism — the long tradition of careful doubt from Pyrrho and Hume to today's sceptics, what it asks of a claim, how it tests one, and how well it has done"
      },
      {
       "label": "Atheism, Agnosticism &amp; Secular Humanism",
       "id": "tp_secularhumanismBtn",
       "title": "Atheism, Agnosticism and Secular Humanism — living without the sacred, what the words mean, where these views came from, the arguments and the answers to them, and what such a life is like"
      },
      {
       "label": "The Philosophy of Science",
       "id": "tp_philsciBtn",
       "title": "The Philosophy of Science — what a theory is and what counts as evidence, from Popper to the replication crisis, and why grading every claim by how well it is supported is the philosophy of science put to work"
      },
      {
       "label": "Epistemology: How We Know",
       "id": "tp_epistemologyBtn",
       "title": "Epistemology — what it means to know something, where knowledge comes from and how each source can fail, an answer to the sceptic, and how we know things together through other people, experts and the internet"
      },
      {
       "label": "Stoicism &amp; the Hellenistic Schools",
       "id": "tp_stoicismBtn",
       "title": "Stoicism and the Hellenistic Schools — the Cynics, Epicureans, Stoics and Sceptics as ways of living, the Roman Stoics, how their ideas led to cognitive therapy, and the modern revival and what the evidence says"
      },
      {
       "label": "American Philosophy",
       "id": "tp_pragmatismBtn",
       "title": "American Philosophy: Pragmatism, Emerson and James — from the Transcendentalists and the Metaphysical Club to Peirce, James and Dewey, and how pragmatism faded and came back"
      },
      {
       "label": "Critical Thinking",
       "id": "tp_critthinkBtn",
       "title": "Critical Thinking — how to weigh an argument and make a good one"
      },
      {
       "label": "How to Read a Study",
       "id": "tp_readstudyBtn",
       "title": "How to Read a Study — from a researcher's question to the headline"
      },
      {
       "label": "Reading the News",
       "id": "tp_readnewsBtn",
       "title": "Reading the News — how news is made and how to read it well"
      },
      {
       "label": "Rhetoric and Persuasion",
       "id": "tp_rhetoricBtn",
       "title": "Rhetoric and Persuasion — how people are moved by words"
      },
      {
       "label": "Conspiracy Thinking",
       "id": "tp_conspiracyBtn",
       "title": "Conspiracy Thinking — real plots, imagined ones, and telling them apart"
      },
      {
       "label": "Changing Your Mind",
       "id": "tp_changemindBtn",
       "title": "Changing Your Mind — how minds change, and how to let your own"
      },
      {
       "label": "Intellectual Humility",
       "id": "tp_intelhumilityBtn",
       "title": "Intellectual Humility — knowing where your knowledge ends"
      },
      {
       "label": "Forecasting",
       "id": "tp_forecastingBtn",
       "title": "Forecasting — saying something useful about what has not happened"
      },
      {
       "label": "Evidence and the Law",
       "id": "tp_evidencelawBtn",
       "title": "Evidence and the Law — how courts decide what happened"
      },
      {
       "label": "Faith and Doubt",
       "id": "tp_faithdoubtBtn",
       "title": "Faith and Doubt — doubt as believers live it"
      },
      {
       "label": "The Sceptics Beyond Greece",
       "id": "tp_sceptbeyondBtn",
       "title": "The Sceptics Beyond Greece — doubt in India, China, Islam, the Bible and beyond"
      },
      {
       "label": "Base Rates and Why Intuition Fails",
       "id": "tp_baseratesBtn",
       "title": "Base Rates and Why Intuition Fails — a positive medical test that probably means nothing, a witness who is usually right but probably wrong this time, a quiet shy man who is more likely a farmer than a librarian, a stadium in Montreal that took thirty years to pay off, and the simple habit that corrects one of the mind's most common errors"
      },
      {
       "label": "Cognitive Biases - The Traps That Fool the Brightest People",
       "id": "tp_biasesBtn",
       "title": "Cognitive Biases - The Traps That Fool the Brightest People — judges swayed by a roll of the dice, experts whose confident ranges miss the truth half the time, an engineer's warning about O-rings set aside on a cold morning, a supersonic jet kept flying because so much had been spent, and the simple checklists and habits that catch errors brilliant minds make"
      },
      {
       "label": "How to Hold a Big Idea Without Fooling Yourself",
       "id": "tp_bigideaBtn",
       "title": "How to Hold a Big Idea Without Fooling Yourself — a physicist's first principle, rays that existed only in the minds of the scientists who saw them, a horse that could do sums, fairies photographed in an English garden, the habits that keep a mind open without letting its brains fall out, and the forecasters who beat the experts"
      },
      {
       "label": "Correlation and Causation - With Examples That Matter",
       "id": "tp_correlationBtn",
       "title": "Correlation and Causation - With Examples That Matter — storks and babies, chocolate and Nobel prizes, a hormone treatment that seemed to protect hearts until a trial showed the opposite, the long fight to prove that smoking causes cancer, a town in Manitoba that tried a guaranteed income, and the tools scientists use to tell what causes what"
      },
      {
       "label": "Why Extraordinary Claims Need Extraordinary Evidence",
       "id": "tp_extraordinaryclaimsBtn",
       "title": "Why Extraordinary Claims Need Extraordinary Evidence — a Scottish philosopher's argument about miracles, a French mathematician's rule of proportion, stones that fell from the sky and were not believed until a whole town saw them, neutrinos that seemed to outrun light, and the long history of the most quoted rule in scepticism"
      },
      {
       "label": "Falsifiability - What Makes an Idea Testable",
       "id": "tp_falsifiabilityBtn",
       "title": "Falsifiability - What Makes an Idea Testable — a young man in Vienna who noticed that Einstein's theory could fail and his friends' theories could not, why a thousand white swans prove nothing and one black swan proves a great deal, a fossil found in the Arctic exactly where a theory said to look, and the courts that have asked whether an idea can be tested"
      },
      {
       "label": "Lone Discoverers Who Were Ignored - Mendel, Wegener and Semmelweis",
       "id": "tp_ignoreddiscoverersBtn",
       "title": "Lone Discoverers Who Were Ignored - Mendel, Wegener and Semmelweis — a friar counting peas in a monastery garden, a weather scientist who said the continents move, a doctor who told other doctors to wash their hands, and the others who were right too early, along with the warning their stories carry about the many who were simply wrong"
      },
      {
       "label": "How Scientists Changed Their Minds - Moving Continents, Germs and an Expanding Universe",
       "id": "tp_mindchangesBtn",
       "title": "How Scientists Changed Their Minds - Moving Continents, Germs and an Expanding Universe — a magnetic profile from the southern ocean so symmetrical it converted a laboratory in weeks, a German chemist who drank cholera to prove germs harmless, Einstein travelling to a California observatory to see the evidence that his universe was wrong, a layer of clay that changed how dinosaurs died, and what it takes for a scientific community to change its mind"
      },
      {
       "label": "Mysteries and Puzzles - Two Kinds of Not Knowing",
       "id": "tp_mysterypuzzleBtn",
       "title": "Mysteries and Puzzles - Two Kinds of Not Knowing — a missing piece that can be found and a question that has no single answer, why the collapse of a giant company was hidden in plain sight, the scripts and theorems that were finally cracked, the philosopher who said we would never know what stars are made of, and the questions about mind and being that may stay open"
      },
      {
       "label": "Occam's Razor and When It Misleads",
       "id": "tp_occamBtn",
       "title": "Occam's Razor and When It Misleads — a medieval friar's principle that the simplest explanation is usually best, the words he never actually wrote, why simplicity so often works, the times it pointed the wrong way, from atoms to a doctor's diagnosis, and the other razors thinkers carry"
      },
      {
       "label": "Paradoxes That Taught Us Something - From Zeno to Newcomb",
       "id": "tp_paradoxesBtn",
       "title": "Paradoxes That Taught Us Something - From Zeno to Newcomb — a runner who can never catch a tortoise, a sentence that is true only if it is false, a game-show door that fooled mathematicians, a night sky that should be blazing, a twin who comes home younger, and a box that a perfect predictor has already filled"
      },
      {
       "label": "The Limits of Reason - What Logic Cannot Reach",
       "id": "tp_reasonlimitsBtn",
       "title": "The Limits of Reason - What Logic Cannot Reach — a tortoise who will not accept the conclusion of a valid argument, three ways every chain of reasons must end, the geometry that was supposed to be certain and turned out to be one of several, a vote that cannot be fair, a man who could reason perfectly and could not decide anything, and what reason can and cannot do for a life"
      },
      {
       "label": "The Limits of Science - Questions It Cannot Answer",
       "id": "tp_sciencelimitsBtn",
       "title": "The Limits of Science - Questions It Cannot Answer — what science does better than anything else, the gap between what is and what ought to be, the edge of the observable universe, the butterfly that defeats forecasts, the experiments that must never be done, and the questions about meaning that remain when every scientific question has been answered"
      },
      {
       "label": "Thought Experiments That Changed Science",
       "id": "tp_thoughtexperimentsBtn",
       "title": "Thought Experiments That Changed Science — two stones tied together and dropped from a tower, a cannon on a mountain firing faster and faster, a young man imagining he could ride a beam of light, a sealed lift falling through space, a person who knows everything about colour but has never seen red, and the runaway trolley"
      },
      {
       "label": "Holding Wonder and Scepticism Together",
       "id": "tp_wonderdoubtBtn",
       "title": "Holding Wonder and Scepticism Together — why philosophy begins in wonder, a pale blue dot seen from six billion kilometres, a magician who exposed false mediums out of respect for real mystery, what awe does to the mind, and the scientists, writers and broadcasters who kept their sense of wonder while refusing to be fooled"
      },
      {
       "label": "Famous Predictions That Were Wrong - And What They Teach About the Future",
       "id": "tp_wrongpredictionsBtn",
       "title": "Famous Predictions That Were Wrong - And What They Teach About the Future — quotations about computers and inventions that nobody actually said, a newspaper that mocked a rocket pioneer and apologised forty-nine years later, a stock market on a permanently high plateau weeks before the crash, famines that did not come, and the predictions that science got astonishingly right"
      },
      {
       "label": "Laws Nobody Passed",
       "id": "tp_eponlawsBtn",
       "title": "Laws Nobody Passed — the rules of thumb that carry people's names"
      },
      {
       "label": "Fermi Estimates: Guessing Well",
       "id": "tp_fermiBtn",
       "title": "Fermi Estimates: Guessing Well — scraps of paper at Trinity and Chicago's piano tuners"
      },
      {
       "label": "The 80/20 Rule, and Where It Fails",
       "id": "tp_paretoBtn",
       "title": "The 80/20 Rule, and Where It Fails — the vital few, heavy tails and the long tail"
      },
      {
       "label": "The Streisand Effect",
       "id": "tp_streisandBtn",
       "title": "The Streisand Effect — the photo of a house and a school-dinner blog"
      },
      {
       "label": "Survivorship Bias",
       "id": "tp_survivorshipBtn",
       "title": "Survivorship Bias — the bombers that did not come back"
      },
      {
       "label": "Goodhart's Law: When a Measure Becomes a Target",
       "id": "tp_goodhartBtn",
       "title": "Goodhart's Law: When a Measure Becomes a Target — rat tails in Hanoi and teaching to the test"
      },
      {
       "label": "Second-Order Effects and Unintended Consequences",
       "id": "tp_secondorderBtn",
       "title": "Second-Order Effects and Unintended Consequences — Bastiat's window, cane toads and Jevons"
      },
      {
       "label": "The Precautionary Principle",
       "id": "tp_precautionBtn",
       "title": "The Precautionary Principle — late lessons and risks on both sides"
      },
      {
       "label": "Steelmanning",
       "id": "tp_steelmanBtn",
       "title": "Steelmanning — Rapoport's rules and the ideological Turing test"
      },
      {
       "label": "How Experts Disagree, and How to Weigh Them",
       "id": "tp_expertsdisagreeBtn",
       "title": "How Experts Disagree, and How to Weigh Them — foxes, hedgehogs and Goldman's five clues"
      },
      {
       "label": "Why Smart People Believe Odd Things",
       "id": "tp_smartoddBtn",
       "title": "Why Smart People Believe Odd Things — Cottingley's fairies and motivated numeracy"
      },
      {
       "label": "The Overton Window",
       "id": "tp_overtonBtn",
       "title": "The Overton Window — what a society treats as sayable"
      },
      {
       "label": "The Map Is Not the Territory",
       "id": "tp_mapterritoryBtn",
       "title": "The Map Is Not the Territory — Korzybski, Borges, Magritte and Box"
      },
      {
       "label": "Why No Voting System Is Fair",
       "id": "tp_fairvoteBtn",
       "title": "Why No Voting System Is Fair — two choices and May's theorem, the spoiler, Borda and Condorcet, the voting cycle, Lewis Carroll's pamphlets, Arrow's theorem, tactical voting, approval and the median voter, the Alabama paradox, and electoral reform in Canada"
      },
      {
       "label": "What Can Never Be Proved - Gödel and Turing",
       "id": "tp_godelturingBtn",
       "title": "What Can Never Be Proved - Gödel and Turing — a mathematician's promise that we must know and we will know, a young logician who proved the day before that we cannot, an imagined machine with a paper tape that defined what computing is, and the questions no program will ever answer"
      },
      {
       "label": "Infinity - Cantor and the Sizes of the Endless",
       "id": "tp_cantorinfinityBtn",
       "title": "Infinity - Cantor and the Sizes of the Endless — why there are exactly as many even numbers as whole numbers, why there are more points on a line than fractions, the endless ladder of ever-larger infinities, the mathematician who discovered them and was called a corrupter of youth, and what infinity means in physics, art and thought"
      }
     ]
    },
    {
     "g": "seen",
     "label": "Seen from the Whole",
     "collapsed": true,
     "items": [
      {
       "label": "Answers Sitting in the Wrong Room",
       "id": "tp_wrongroomBtn",
       "title": "Answers Sitting in the Wrong Room — answers found in one field that another field still needs"
      },
      {
       "label": "The Same Shape, Again and Again",
       "id": "tp_sameshapeBtn",
       "title": "The Same Shape, Again and Again — patterns that recur across fields that never compare notes"
      },
      {
       "label": "The Assumptions Nobody Checks",
       "id": "tp_uncheckedBtn",
       "title": "The Assumptions Nobody Checks — beliefs so common they pass for facts"
      },
      {
       "label": "The Questions That Belong to No One",
       "id": "tp_nobodysjobBtn",
       "title": "The Questions That Belong to No One — questions that fall between fields, agencies and markets"
      },
      {
       "label": "What We Knew and Lost",
       "id": "tp_forgottenBtn",
       "title": "What We Knew and Lost — knowledge humanity once held and then lost"
      },
      {
       "label": "Mistakes That Keep Coming Back",
       "id": "tp_samemistakeBtn",
       "title": "Mistakes That Keep Coming Back — errors that return in new forms"
      },
      {
       "label": "The Shape of Our Ignorance",
       "id": "tp_ignoranceBtn",
       "title": "The Shape of Our Ignorance — where humanity's ignorance lies, and why it lies there"
      },
      {
       "label": "Small Causes, Long Shadows",
       "id": "tp_longshadowsBtn",
       "title": "Small Causes, Long Shadows — slow changes too gradual for any one lifetime to notice"
      },
      {
       "label": "What Every Tradition Arrives At",
       "id": "tp_convergenceBtn",
       "title": "What Every Tradition Arrives At — where peoples and sciences that never met reach the same answers"
      },
      {
       "label": "Where the Fields Disagree Without Knowing It",
       "id": "tp_silentconflictBtn",
       "title": "Where the Fields Disagree Without Knowing It — contradictions between fields that rarely read each other"
      },
      {
       "label": "Known and Not Done",
       "id": "tp_knowdogapBtn",
       "title": "Known and Not Done — cures and fixes that are known and still not used"
      },
      {
       "label": "What Counts Because It Can Be Counted",
       "id": "tp_edgesmeasureBtn",
       "title": "What Counts Because It Can Be Counted — how what is easy to count comes to stand for what matters"
      },
      {
       "label": "What the Whole Record Suggests",
       "id": "tp_wholerecordBtn",
       "title": "What the Whole Record Suggests — the boldest readings of the whole record, each labelled and tested"
      },
      {
       "label": "What We Know, Can Know, Need, Want and Should Know",
       "id": "tp_fiveknowsBtn",
       "title": "What We Know, Can Know, Need, Want and Should Know — what we know, can know, need, want and should know"
      }
     ]
    },
    {
     "g": "pt",
     "label": "Peoples &amp; Antiquity",
     "collapsed": true,
     "items": [
      {
       "label": "The Vikings",
       "id": "tp_vikingsBtn",
       "title": "The Vikings — seafarers, raiders, traders and explorers of the Norse age"
      },
      {
       "label": "The Celts",
       "id": "tp_celticBtn",
       "title": "The Celts — peoples, art, myth and the living Celtic world"
      },
      {
       "label": "Britannia",
       "id": "tp_britanniaBtn",
       "title": "Britannia — ancient Britain from Stonehenge to the end of Rome"
      },
      {
       "label": "Ancient Civilizations",
       "id": "tp_ancientcivBtn",
       "title": "Ancient Civilizations — the first cities, writing, and empires"
      },
      {
       "label": "The Sumerians",
       "id": "tp_sumeriansBtn",
       "title": "The Sumerians — the people of the first cities of southern Iraq"
      },
      {
       "label": "The Akkadians and Assyrians",
       "id": "tp_assyriansBtn",
       "title": "The Akkadians and Assyrians — from Sargon of Akkad to the fall of Nineveh, and the Assyrians today"
      },
      {
       "label": "The Hittites",
       "id": "tp_hittitesBtn",
       "title": "The Hittites — the kingdom of Hatti and the oldest written Indo-European language"
      },
      {
       "label": "The Bronze Age Collapse",
       "id": "tp_bronzecollapseBtn",
       "title": "The Bronze Age Collapse — the great kingdoms that fell within a lifetime"
      },
      {
       "label": "The Phoenicians and Carthage",
       "id": "tp_phoeniciansBtn",
       "title": "The Phoenicians and Carthage — the traders of the Lebanese coast and the city they founded in Africa"
      },
      {
       "label": "The Minoans and Mycenaeans",
       "id": "tp_minoansBtn",
       "title": "The Minoans and Mycenaeans — the Bronze Age palaces of Crete and the citadels of mainland Greece"
      },
      {
       "label": "The Etruscans",
       "id": "tp_etruscansBtn",
       "title": "The Etruscans — the people of ancient Tuscany, before and beside Rome"
      },
      {
       "label": "The Persians",
       "id": "tp_persiansBtn",
       "title": "The Persians — the empire of Cyrus and Darius, and the Parthians and Sasanians after it"
      },
      {
       "label": "The Scythians",
       "id": "tp_scythiansBtn",
       "title": "The Scythians — the horse peoples of the steppe from the Danube to the Altai"
      },
      {
       "label": "Kush and Nubia",
       "id": "tp_kushBtn",
       "title": "Kush and Nubia — the kingdoms of the Nile south of Egypt, from Kerma to Meroë and Christian Nubia"
      },
      {
       "label": "Aksum",
       "id": "tp_aksumBtn",
       "title": "Aksum — the highland kingdom between Rome and India, its coins, its stelae and its kings"
      },
      {
       "label": "Great Zimbabwe",
       "id": "tp_greatzimbabweBtn",
       "title": "Great Zimbabwe — the stone city of the southern African plateau, its walls, its birds and its builders"
      },
      {
       "label": "The Olmec",
       "id": "tp_olmecBtn",
       "title": "The Olmec — the first towns of Mexico's Gulf coast, the rubber, the heads and the jade"
      },
      {
       "label": "The Maya",
       "id": "tp_mayaBtn",
       "title": "The Maya — the forest kingdoms of the holy lords, their wars, their scribes and their books"
      },
      {
       "label": "The Aztecs",
       "id": "tp_aztecsBtn",
       "title": "The Aztecs — the lake city of the Mexica, its feasts, its money of beans and cloth, and the Nahua world after the fall"
      },
      {
       "label": "The Inca",
       "id": "tp_incaBtn",
       "title": "The Inca — the four quarters of the Andes, potatoes and frost, cloth and cords, Cusco's living dead and the Quechua world now"
      },
      {
       "label": "The Khmer",
       "id": "tp_khmerBtn",
       "title": "The Khmer — rice, fish and the great lake, the god-kings' temple-mountains, Angkor Wat, and the Khmer world that carried on"
      },
      {
       "label": "The Mongols",
       "id": "tp_mongolsBtn",
       "title": "The Mongols — the herders of the high grassland, Temüjin and the nation he made, the women of the golden family, and Mongolia since"
      },
      {
       "label": "The Polynesians",
       "id": "tp_polynesiansBtn",
       "title": "The Polynesians — the voyagers of the great ocean triangle, their canoes and chiefs, tattoo and barkcloth, Rapa Nui, Aotearoa and the islands now"
      },
      {
       "label": "Cargo Cults, and What They Actually Were",
       "id": "tp_cargocultsBtn",
       "title": "Cargo Cults, and What They Actually Were — the islanders, the planes and a question about fairness"
      },
      {
       "label": "The Picts",
       "id": "tp_pictsBtn",
       "title": "The Picts — the painted people of the north, their kings and carved stones, forts, silver and saints, and the turning of Pictland into Alba"
      },
      {
       "label": "The Anglo-Saxons",
       "id": "tp_anglosaxonsBtn",
       "title": "The Anglo-Saxons — the settlers who became the English, their kings and hoards, books and riddles, laws, and the last English century"
      },
      {
       "label": "The Normans",
       "id": "tp_normansBtn",
       "title": "The Normans — Northmen turned French, the conquest of England, the kingdom of Sicily, the crusader princes, and what they left behind"
      },
      {
       "label": "The Amazigh",
       "id": "tp_amazighBtn",
       "title": "The Amazigh — the free people of North Africa, their kings and queens, the empires of the veil and the mountain, the Tuareg, and the springs that brought their language back"
      },
      {
       "label": "The Sámi",
       "id": "tp_samiBtn",
       "title": "The Sámi — the people of Sápmi, their nine languages, the drums and the missionaries, the reindeer year, the joik, and the road from the Alta river to three parliaments"
      },
      {
       "label": "The Ainu",
       "id": "tp_ainuBtn",
       "title": "The Ainu — the people of the northern islands, the kamuy, the songs Chiri Yukie wrote down, the trading posts and the colony, and the road to recognition"
      },
      {
       "label": "The Haudenosaunee",
       "id": "tp_haudenosauneeBtn",
       "title": "The Haudenosaunee — the people of the longhouse, the words before all else, the Peacemaker and the Great Law, the clans, the empires and the republic, the communities of Canada and the Confederacy now"
      },
      {
       "label": "The Anishinaabe",
       "id": "tp_anishinaabeBtn",
       "title": "The Anishinaabe — the Three Fires and the clans, the long walk west, Nanabozho and the winter stories, rice and birchbark, the treaties, the schools and the water, and the language now"
      },
      {
       "label": "The Wendat",
       "id": "tp_wendatBtn",
       "title": "The Wendat — the four nations of Wendake, corn and the northern trade, the last winter on Gahoendoe, Wendake beside Quebec, the Wyandot of the west, Kondiaronk and the confederacy kindled again"
      },
      {
       "label": "The Inuit",
       "id": "tp_inuitBtn",
       "title": "The Inuit — the people and their names, sewing, the lamp and the dogs, what is kept, the strangers who took people away, the moves and the apologies, four homelands, the language and the makers"
      },
      {
       "label": "The Hopi",
       "id": "tp_hopiBtn",
       "title": "The Hopi — their villages, clans, farming and language, the dispute over their land, and Hopi life today"
      },
      {
       "label": "The Grand Canyon: Myth & Lore",
       "id": "tp_grandcanyonBtn",
       "title": "The Grand Canyon: Myth & Lore — the theories, stories, sightings and inventions"
      },
      {
       "label": "The Younger Dryas",
       "id": "tp_youngerdryasBtn",
       "title": "The Younger Dryas — the great abrupt cooling: science, mystery, and debate"
      },
      {
       "label": "Songlines and the Sky: Aboriginal Australian Knowledge",
       "id": "tp_songlinesBtn",
       "title": "Songlines and the Sky: Aboriginal Australian Knowledge — songs that are maps across a continent, an emu made of the dark spaces in the Milky Way, stories that remember coastlines drowned seven thousand years ago, and the oldest continuing knowledge of the sky on Earth"
      },
      {
       "label": "Inuit Sea Ice and the Art of Finding the Way",
       "id": "tp_seaiceBtn",
       "title": "Inuit Sea Ice and the Art of Finding the Way — how Inuit read sea ice, snowdrifts, winds, clouds and stars to travel and hunt across the Arctic, how that knowledge found the lost Franklin ships, and how it now works alongside sensors and satellites as the ice changes"
      },
      {
       "label": "Traditional Ecological Knowledge: What Long Watching Knows",
       "id": "tp_tekBtn",
       "title": "Traditional Ecological Knowledge: What Long Watching Knows — knowledge of land, water, plants and animals built over generations by people who depended on them, from the whale counts of Alaska to the clam gardens of British Columbia, and how it is learning to work alongside science"
      },
      {
       "label": "Indigenous Medicine and the Plants It Found",
       "id": "tp_indigenousmedicineBtn",
       "title": "Indigenous Medicine and the Plants It Found — the Andean bark that cured malaria, the Amazon arrow poison that made modern surgery safer in a Montreal hospital, the Madagascar flower turned into a cancer drug in London, Ontario, and the healing traditions of Indigenous peoples in Canada today"
      },
      {
       "label": "The Knowledge in Hands: What Masters Cannot Put Into Words",
       "id": "tp_handknowledgeBtn",
       "title": "The Knowledge in Hands: What Masters Cannot Put Into Words — why a firefighter senses a floor about to collapse, a chicken sexer cannot explain how she knows, a man with no new memories learned a new skill, and a nuclear agency forgot how to make a material it had made for decades"
      },
      {
       "label": "The Origin of Language",
       "id": "tp_langoriginBtn",
       "title": "The Origin of Language — spoken words leave no fossils, and in 1866 the linguists of Paris banned the question outright. How the origin of language came back as science"
      }
     ]
    },
    {
     "g": "hi",
     "label": "History",
     "collapsed": true,
     "items": [
      {
       "label": "World History",
       "id": "tp_worldhistoryBtn",
       "title": "World History: The Human Story — the story of people from the first humans to today, told as one connected whole, and the questions historians still argue over"
      },
      {
       "label": "Archaeology",
       "id": "tp_archaeologyBtn",
       "title": "Archaeology: How the Past Is Known — how the past is dug up and dated, the great finds and the famous frauds, and how a claim about the past gets tested"
      },
      {
       "label": "Ancient Egypt",
       "id": "tp_egyptBtn",
       "title": "Ancient Egypt — life along the river, the kingdoms, the gods and the tombs, how the old writing was finally read, and the myths about it set straight"
      },
      {
       "label": "Greece &amp; Rome",
       "id": "tp_greeceromeBtn",
       "title": "Greece and Rome — from the Greek city-states, Athens and Sparta, and Alexander to the Roman Republic and Empire, and what we inherited from them"
      },
      {
       "label": "China &amp; India",
       "id": "tp_chinaindiaBtn",
       "title": "China and India: The Long Histories — the dynasties, empires and faiths of both, their meeting with the West, and where they stand now"
      },
      {
       "label": "The Americas Before Columbus",
       "id": "tp_precolumbianBtn",
       "title": "The Americas Before Columbus — how people first came to the Americas, the Maya, Aztec and Inca, the mound builders and the peoples of the Southwest, up to 1492"
      },
      {
       "label": "Europe from Rome to the Revolutions",
       "id": "tp_europehistBtn",
       "title": "Europe from Rome to the Revolutions — from the fall of Rome through the Middle Ages, the Renaissance, the Reformation and the wars, up to 1789"
      },
      {
       "label": "The Renaissance",
       "id": "tp_renaissanceBtn",
       "title": "The Renaissance — the humanists, Florence and the courts, and the lives beneath them"
      },
      {
       "label": "The Reformation",
       "id": "tp_reformationBtn",
       "title": "The Reformation — from the trade in pardons to the parish, the free churches and the long arguments"
      },
      {
       "label": "The Age of Exploration",
       "id": "tp_explorationBtn",
       "title": "The Age of Exploration — the sea roads to India, the Atlantic crossing and the voyage round the world"
      },
      {
       "label": "The Industrial Revolution",
       "id": "tp_industrialBtn",
       "title": "The Industrial Revolution — cotton, coal and steam, the mills and their children, and the towns they made"
      },
      {
       "label": "The Age of Revolutions",
       "id": "tp_revolutionsBtn",
       "title": "The Age of Revolutions — from Corsica and the Andes to Haiti, Spanish America and the barricades of 1848"
      },
      {
       "label": "The Ottoman Empire",
       "id": "tp_ottomansBtn",
       "title": "The Ottoman Empire — six centuries of a dynasty, its slaves and viziers, its peoples, its reforms and its end"
      },
      {
       "label": "The Islamic World",
       "id": "tp_islamicworldBtn",
       "title": "The Islamic World — the caliphs' cities from Damascus to Córdoba, the Mamluks and the Mongols, and the roads that held it together"
      },
      {
       "label": "The Silk Road",
       "id": "tp_silkroadBtn",
       "title": "The Silk Road — the routes across Asia, the merchants of Samarkand, pilgrims, faiths and the Mongol peace"
      },
      {
       "label": "Africa: The History",
       "id": "tp_africahistoryBtn",
       "title": "Africa: The History — the Sahel empires, the forest kingdoms, the Swahili coast, the south and the years since independence"
      },
      {
       "label": "Japan: The History",
       "id": "tp_japanhistoryBtn",
       "title": "Japan: The History — the first pots and the keyhole tombs, the Heian court, the shoguns, the Tokugawa peace, Meiji, empire and the years since"
      },
      {
       "label": "Russia: The History",
       "id": "tp_russiahistoryBtn",
       "title": "Russia: The History — Kyiv and Novgorod, the Horde and Moscow, the tsars, the freeing of the serfs, the last tsar, Soviet lives and the years since"
      },
      {
       "label": "Southeast Asia: The History",
       "id": "tp_seasiahistoryBtn",
       "title": "Southeast Asia: The History — the monsoon lands from Funan and Borobudur to Angkor, Majapahit and Malacca, the colonies, Siam, Rizal and independence"
      },
      {
       "label": "The United States: The History",
       "id": "tp_ushistoryBtn",
       "title": "The United States: The History — Jamestown and Plymouth, the young republic, removal and the march west, the Civil War, Reconstruction and Jim Crow, the New Deal, civil rights and the decades since"
      },
      {
       "label": "Latin America: The History",
       "id": "tp_latamhistoryBtn",
       "title": "Latin America: The History — Potosí and the castes, Mexico's first century and its revolution, Brazil's empire and the end of slavery, the islands, the Cold War and the generals, and the decades since"
      },
      {
       "label": "Plagues and Pandemics",
       "id": "tp_plaguesBtn",
       "title": "Plagues and Pandemics — Athens and Justinian, the Black Death, quarantine and Eyam, the third plague, cholera, yellow fever and typhus, consumption, 1918, AIDS, Ebola and COVID-19"
      },
      {
       "label": "Slavery and Abolition",
       "id": "tp_slaveryBtn",
       "title": "Slavery and Abolition — owning a person, Athens and Rome, sugar and the crossing, the voices of the enslaved, the risings, the campaign in Britain, the endings, what came after, repair, and slavery now"
      },
      {
       "label": "Women's History",
       "id": "tp_womenhistoryBtn",
       "title": "Women's History — finding the women, the oldest laws, work and rule, the wife in law, the first arguments, the vote, wages and wars, bodies and births, the second wave, the first leaders, and where things stand"
      },
      {
       "label": "Rosalind Franklin",
       "id": "tp_rosalindfranklinBtn",
       "title": "Rosalind Franklin — Photograph 51, viruses and credit"
      },
      {
       "label": "Lise Meitner",
       "id": "tp_meitnerBtn",
       "title": "Lise Meitner — fission explained on a walk in the snow"
      },
      {
       "label": "The Story of Money",
       "id": "tp_moneystoryBtn",
       "title": "The Story of Money — barley and silver, coins, China's paper, banks and notes, John Law, money in Canada, gold to 1971, money that died, the card, money made of code, and what stands behind it"
      },
      {
       "label": "The Twenty-First Century So Far",
       "id": "tp_twentyfirstBtn",
       "title": "The Twenty-First Century So Far — the turn of the millennium and September 2001, the war on terror, the crash, the uprisings, Ukraine, China and India, the feed and the machine, a warming world, fewer children, the Middle East, Sudan, and the two ledgers"
      },
      {
       "label": "The Twentieth Century",
       "id": "tp_twentiethBtn",
       "title": "The Twentieth Century — the two world wars, the revolutions and the Depression, the Cold War, the end of empires, and the world as it stood in 2000"
      },
      {
       "label": "The First Peoples of Canada",
       "id": "tp_firstpeoplesBtn",
       "title": "The First Peoples of Canada — the peoples and their lands, the treaties, the Indian Act and the schools, and life today, told in the nations' own words as well as the record"
      },
      {
       "label": "Canada: The History",
       "id": "tp_canadahistoryBtn",
       "title": "Canada: The History — the country's story from New France and the Conquest through Confederation, the railway and the wars to the welfare state, the Charter and today"
      },
      {
       "label": "The Rideau Canal",
       "id": "tp_rideaucanalBtn",
       "title": "The Rideau Canal — Colonel By's slackwater canal and the Skateway"
      },
      {
       "label": "Grey Owl",
       "id": "tp_greyowlBtn",
       "title": "Grey Owl — Archie Belaney, Anahareo and the beavers",
       "also": [
        "gray"
       ]
      },
      {
       "label": "The Mad Trapper of Rat River",
       "id": "tp_madtrapperBtn",
       "title": "The Mad Trapper of Rat River — forty-eight days on the Rat River trail"
      },
      {
       "label": "The Avro Arrow",
       "id": "tp_avroarrowBtn",
       "title": "The Avro Arrow — the CF-105, Black Friday and the engineers who left"
      },
      {
       "label": "Canadian Inventions Nobody Credits",
       "id": "tp_canadianinventBtn",
       "title": "Canadian Inventions Nobody Credits — the egg carton, the paint roller and the rest"
      },
      {
       "label": "The Chilkoot",
       "id": "tp_chilkoottrailBtn",
       "title": "The Chilkoot — the pass, the ton of goods and the line in the snow"
      },
      {
       "label": "The St. Roch and Henry Larsen",
       "id": "tp_strochBtn",
       "title": "The St. Roch and Henry Larsen — the Northwest Passage both ways"
      },
      {
       "label": "The Ross Rifle",
       "id": "tp_rossrifleBtn",
       "title": "The Ross Rifle — a target rifle in the mud of Ypres"
      },
      {
       "label": "The Fenian Raids",
       "id": "tp_fenianraidsBtn",
       "title": "The Fenian Raids — Ridgeway, McGee and Confederation"
      },
      {
       "label": "The Pig War",
       "id": "tp_pigwarBtn",
       "title": "The Pig War — a shot pig and a sensible admiral"
      },
      {
       "label": "The Aroostook War",
       "id": "tp_aroostookBtn",
       "title": "The Aroostook War — the war with no battles and the 1842 line"
      },
      {
       "label": "Ontario &amp; the Grand River",
       "id": "tp_ontariohistoryBtn",
       "title": "Ontario and the Grand River Country — the province's story and the Grand River valley, from the glaciers to the county's present"
      },
      {
       "label": "The Library of Alexandria and What Was Really Lost",
       "id": "tp_alexandriaBtn",
       "title": "The Library of Alexandria and What Was Really Lost — the greatest library of the ancient world, the scholars who worked in it, the fires and slow decline that ended it, the books that vanished and the ones that survived, and the scrolls from Herculaneum now being read by machines"
      },
      {
       "label": "The Burnt Library of Herculaneum",
       "id": "tp_burntlibraryBtn",
       "title": "The Burnt Library of Herculaneum — the scrolls that Vesuvius saved by burning them"
      },
      {
       "label": "How the Alphabet Was Invented Once and Spread Everywhere",
       "id": "tp_alphabetBtn",
       "title": "How the Alphabet Was Invented Once and Spread Everywhere — almost every alphabet in use today descends from one invention made about four thousand years ago. The turquoise mines of Sinai and the rock at Wadi el-Hol, ox, house and water, writing without vowels and the mothers of reading, Ugarit's alphabet in clay and the oldest order of the letters, the Phoenicians and early Hebrew writing, Aramaic carrying letters from Egypt to Mongolia, the Arabic script and its calligraphy, the Greeks adding vowels, Etruscans, Romans and the letter G, Cyril and Methodius, runes and Ogham, Ashoka and the scripts of India, Hangul designed by a king, the alphabet's family tree, letters in Canada, and Unicode"
      },
      {
       "label": "The Days That Broke Towns",
       "id": "tp_cdndisastersBtn",
       "title": "The Days That Broke Towns — canada's great disasters and what came after them"
      },
      {
       "label": "Chinese Invention, Seen from China",
       "id": "tp_chineseinventionBtn",
       "title": "Chinese Invention, Seen from China — paper, printing, the compass and gunpowder, along with cast iron, a clock tower with an escapement and an instrument that sensed distant earthquakes, told as part of China's own long history of ingenuity rather than as gifts to the West"
      },
      {
       "label": "Cave Paintings and the First Art",
       "id": "tp_firstartBtn",
       "title": "Cave Paintings and the First Art — tens of thousands of years ago, people carried small flames deep into caves and painted animals on the rock. Altamira and the sceptic's apology, the boys who found Lascaux and the green sickness that closed it, Chauvet sealed by a rockfall, older paintings on Sulawesi and Borneo, engraved ochre at Blombos and a zigzag made by Homo erectus, the Neanderthal debate and the rings of Bruniquel, the Lion Man, the first figures and flutes, hands on the wall and children's finger lines, pigments, lamps and scaffolding, animals made to move by firelight, the thirty-two signs, caves that echo, hunting magic and trance, San and Aboriginal rock art, the teaching rocks of Peterborough, Agawa, Mazinaw and Áísínai'pi, and the work of keeping it all"
      },
      {
       "label": "How the First Cities Began",
       "id": "tp_firstcitiesBtn",
       "title": "How the First Cities Began — for most of human history, nobody lived in a city. The urban revolution and what makes a city, the tower of Jericho and the rooftop town of Çatalhöyük, the giant burned settlements of Ukraine, Uruk with its temples, ration bowls and Gilgamesh's wall, marshes and trade in Mesopotamia, Tell Brak and Eridu, Egypt's kingdom of villages and the pyramid builders' town, the drains and standard bricks of the Indus, Liangzhu's dams and the stone city of Shimao, Caral's pyramids built on cotton and anchovies, Jenné-jeno without a king, Teotihuacan and Cahokia, farming first or cities first, life among strangers, the Huron-Wendat town at the Mantle site, and a species that now lives mostly in cities"
      },
      {
       "label": "The First Tools and the First Fire",
       "id": "tp_firsttoolsBtn",
       "title": "The First Tools and the First Fire — for more than three million years, people and their ancestors have struck stones together to make sharp edges. The tools of Lomekwi older than the genus Homo, the Oldowan of Olduvai and the hippo butchered at Nyayanga, chimpanzee nut-cracking sites and monkeys that make flakes by accident, the handaxe and its puzzling beauty, the Levallois method and the first hafted spears, Neanderthal birch-tar glue and ochre glue at Sibudu, the wooden spears of Schöningen and a structure at Kalambo Falls, bone harpoons and the first needles, fire found and fire made from Wonderwerk to Barnham, heat-treated stone and landscapes shaped by burning, the revolution that wasn't, Tasmania and fragile knowledge, learning to knap, Ramah chert and Sheguiandah, Lake Superior copper, and the tool as a seed"
      },
      {
       "label": "The First Writing",
       "id": "tp_firstwritingBtn",
       "title": "The First Writing — writing began with marks on clay counting barley. Clay tokens and the envelopes that held them, the first tablets of Uruk and the name Kushim, wedges in clay and the rebus that turned pictures into sounds, the tablet house and its grumbling students, labels in a royal tomb at Abydos, Champollion and the four scholars who proved cuneiform could be read, laws, merchants' letters and Enheduanna, Gilgamesh and a library baked by fire, Shang oracle bones, the Maya books burned and their script read again, Sequoyah's syllabary, scripts nobody can read, birchbark scrolls, wampum and Cree and Inuktitut syllabics, Thamus's worry about memory, and reading for the few and for all"
      },
      {
       "label": "Writing Nobody Can Read",
       "id": "tp_unreadscriptsBtn",
       "title": "Writing Nobody Can Read — scripts still waiting for their readers"
      },
      {
       "label": "The Horse: Dying Out in the Americas and Coming Back",
       "id": "tp_horseamericasBtn",
       "title": "The Horse: Dying Out in the Americas and Coming Back — born here, lost, and brought back in 1493"
      },
      {
       "label": "The First Farmers and the Grains They Changed",
       "id": "tp_firstfarmersBtn",
       "title": "The First Farmers and the Grains They Changed — founder crops, teosinte and the costs of farming"
      },
      {
       "label": "The Origin of Cooking",
       "id": "tp_cookingoriginBtn",
       "title": "The Origin of Cooking — fire, food and the shrinking human gut"
      },
      {
       "label": "The First Boats and the Peopling of the Oceans",
       "id": "tp_firstboatsBtn",
       "title": "The First Boats and the Peopling of the Oceans — Sahul, the Pesse canoe and the Austronesian voyages"
      },
      {
       "label": "The First Musical Instruments",
       "id": "tp_firstinstrumentsBtn",
       "title": "The First Musical Instruments — bone flutes, a conch horn and the lyres of Ur"
      },
      {
       "label": "The First Maps",
       "id": "tp_firstmapsBtn",
       "title": "The First Maps — engraved stones, clay valleys and stick charts"
      },
      {
       "label": "The First Pottery",
       "id": "tp_firstpotteryBtn",
       "title": "The First Pottery — Ice Age pots, Jōmon and what residues tell"
      },
      {
       "label": "The First Glass",
       "id": "tp_firstglassBtn",
       "title": "The First Glass — obsidian, Uluburun's ingots and glassblowing"
      },
      {
       "label": "How Writing Numbers Came Before Writing Words",
       "id": "tp_numbersfirstBtn",
       "title": "How Writing Numbers Came Before Writing Words — tokens, envelopes and the accounts of Uruk"
      },
      {
       "label": "Counting in Twelves, Twenties and Sixties",
       "id": "tp_countbasesBtn",
       "title": "Counting in Twelves, Twenties and Sixties — fingers, the dozen and Babylon's sixty"
      },
      {
       "label": "The Origin of Names",
       "id": "tp_namesoriginBtn",
       "title": "The Origin of Names — first names, surnames by law and the atiq"
      },
      {
       "label": "The London Beer Flood and the Boston Molasses Flood",
       "id": "tp_beerfloodBtn",
       "title": "The London Beer Flood and the Boston Molasses Flood — a wave of porter and a wave of molasses"
      },
      {
       "label": "The Radium Girls",
       "id": "tp_radiumgirlsBtn",
       "title": "The Radium Girls — lip, dip, paint, and the women who sued"
      },
      {
       "label": "Typhoid Mary and Silent Carriers",
       "id": "tp_typhoidmaryBtn",
       "title": "Typhoid Mary and Silent Carriers — a healthy carrier and North Brother Island"
      },
      {
       "label": "The Great Emu War",
       "id": "tp_emuwarBtn",
       "title": "The Great Emu War — machine guns against twenty thousand emus"
      },
      {
       "label": "The Children's Crusade",
       "id": "tp_childrenscrusadeBtn",
       "title": "The Children's Crusade — 1212, the pueri and the legend"
      },
      {
       "label": "The Dead Sea Scrolls",
       "id": "tp_deadseascrollsBtn",
       "title": "The Dead Sea Scrolls — Qumran's caves and the oldest Bible"
      },
      {
       "label": "The House of Wisdom: Baghdad's Translators and Thinkers",
       "id": "tp_houseofwisdomBtn",
       "title": "The House of Wisdom: Baghdad's Translators and Thinkers — how a new capital on the Tigris gathered the learning of Greece, Persia and India, translated it into Arabic, and built on it algebra, the word algorithm, measured the Earth and named the stars, before the Mongols came in 1258"
      },
      {
       "label": "Hypatia and the Women of Ancient Science",
       "id": "tp_hypatiaBtn",
       "title": "Hypatia and the Women of Ancient Science — the mathematician and philosopher of Alexandria killed by a mob in 415, the legends that grew around her, and the women before and after her, physicians in Egypt, a perfume-maker in Babylon, alchemists in Alexandria and an eclipse-predictor in Thessaly, whose names survived when so many others did not"
      },
      {
       "label": "Physicians and Opticians of the Islamic Golden Age",
       "id": "tp_islamicmedicineBtn",
       "title": "Physicians and Opticians of the Islamic Golden Age — hospitals open to all with music for the patients, a doctor in Baghdad who tested treatments with a comparison group, a canon of medicine read in Europe for six hundred years, the man who discovered the lungs' circulation, and the scholar who proved that we see because light enters the eye"
      },
      {
       "label": "The Library",
       "id": "tp_librariesBtn",
       "title": "The Library — how books came off their chains and into everyone's hands"
      },
      {
       "label": "Navigators of the Norse and the Pacific",
       "id": "tp_norsenavigatorsBtn",
       "title": "Navigators of the Norse and the Pacific — open boats on the North Atlantic, sailing directions kept in memory, a crystal that may have found the sun through cloud, the first Europeans in North America at L'Anse aux Meadows, and the ocean people of the Pacific who crossed far greater distances"
      },
      {
       "label": "How Ordinary Life Was Invented",
       "id": "tp_ordinarylifeBtn",
       "title": "How Ordinary Life Was Invented — where the shape of an ordinary life came from"
      },
      {
       "label": "Polynesian Wayfinding and the Hōkūleʻa",
       "id": "tp_pacificwayfindingBtn",
       "title": "Polynesian Wayfinding and the Hōkūleʻa — how the people of the Pacific found and settled thousands of islands across a third of the planet without instruments, reading stars, swells, birds and clouds, and how one canoe in 1976 proved the doubters wrong"
      },
      {
       "label": "Self-Taught Minds: Faraday, Ramanujan and Mary Anning",
       "id": "tp_selftaughtBtn",
       "title": "Self-Taught Minds: Faraday, Ramanujan and Mary Anning — a bookbinder's apprentice who discovered how electricity and magnetism are linked, a clerk in Madras who filled notebooks with mathematics that is still being decoded, and a poor woman on the Dorset coast who found the sea dragons that changed geology"
      },
      {
       "label": "Self-Taught Naturalists: Gilbert White and Anna Botsford Comstock",
       "id": "tp_naturalistsBtn",
       "title": "Self-Taught Naturalists: Gilbert White and Anna Botsford Comstock — Selborne's curate and the Handbook of Nature Study"
      },
      {
       "label": "Inventors Who Were Never Paid",
       "id": "tp_unpaidinventorsBtn",
       "title": "Inventors Who Were Never Paid — Lizzie Magie, Meucci, Goodyear and Armstrong"
      },
      {
       "label": "The Ice Trade",
       "id": "tp_icetradeBtn",
       "title": "The Ice Trade — the Ice King, the ice plough and Walden's ice in India"
      },
      {
       "label": "How Cold Changed Dinner",
       "id": "tp_coldkitchenBtn",
       "title": "How Cold Changed Dinner — what the refrigerator did to what we eat"
      },
      {
       "label": "The Bicycle and Women's Freedom",
       "id": "tp_bicyclefreeBtn",
       "title": "The Bicycle and Women's Freedom — what happened in the 1890s when a woman could go ten miles by herself for nothing"
      },
      {
       "label": "Lamplighters and Gaslight",
       "id": "tp_gaslightBtn",
       "title": "Lamplighters and Gaslight — coal gas, lamplighters and the gas mantle"
      },
      {
       "label": "Pneumatic Tube Mail",
       "id": "tp_pneumaticmailBtn",
       "title": "Pneumatic Tube Mail — the petit bleu and tubes under Manhattan"
      },
      {
       "label": "Shorthand",
       "id": "tp_shorthandBtn",
       "title": "Shorthand — Tiro's notes, Pepys, Pitman and Gregg"
      },
      {
       "label": "The Pony Express",
       "id": "tp_ponyexpressBtn",
       "title": "The Pony Express — eighteen months of riders, ended by the wire"
      },
      {
       "label": "Family History",
       "id": "tp_familyhistoryBtn",
       "title": "Family History — how people trace the families they came from, through parish registers, censuses and ship lists, the myths that grow in every family, and the arithmetic that makes everyone a cousin"
      },
      {
       "label": "Coming to Canada",
       "id": "tp_immigrationBtn",
       "title": "Coming to Canada — who was let in and who was kept out, the ships turned away, the refugees sponsored by ordinary families, and how the country chooses newcomers now"
      },
      {
       "label": "School: A History",
       "id": "tp_schoolingBtn",
       "title": "School: A History — from the tablet houses of Sumer to the free schools of Ontario"
      },
      {
       "label": "Maps and Mapmakers",
       "id": "tp_mapsBtn",
       "title": "Maps and Mapmakers — a world on a clay tablet, a cathedral map with monsters at its edges, the man who walked western Canada with a telescope, the grid laid over the prairies, and the mountains and towns that existed only on paper"
      },
      {
       "label": "Flight",
       "id": "tp_flightBtn",
       "title": "Flight — from balloons carrying a sheep, a duck and a rooster to the bicycle makers of Dayton, the first flight in Canada over a frozen lake, how a wing really holds a plane up, and why flying became the safest way to travel"
      },
      {
       "label": "Why Things Last",
       "id": "tp_lastingBtn",
       "title": "Why Things Last — almost everything people make, and almost every living thing, disappears. A few things last for centuries or millennia"
      }
     ]
    },
    {
     "g": "fm",
     "label": "Faith &amp; Mysticism",
     "collapsed": true,
     "items": [
      {
       "label": "Judaism",
       "id": "tp_judaismBtn",
       "title": "Judaism — covenant, Torah, and the faith and people of Israel"
      },
      {
       "label": "Kabbalah",
       "id": "tp_kabbalahBtn",
       "title": "Kabbalah — the mystical tradition of Judaism, the Tree of Life"
      },
      {
       "label": "Christianity",
       "id": "tp_christianityBtn",
       "title": "Christianity — the world's largest faith: Jesus, the Bible, the traditions"
      },
      {
       "label": "Catholicism",
       "id": "tp_catholicismBtn",
       "title": "Catholicism — the Roman Catholic Church, the Pope, the sacraments"
      },
      {
       "label": "Orthodox Christianity",
       "id": "tp_orthodoxyBtn",
       "title": "Orthodox Christianity — the liturgy, the icon, the fast and the elders"
      },
      {
       "label": "Protestantism",
       "id": "tp_protestantismBtn",
       "title": "Protestantism — from Wycliffe to the Pentecostals"
      },
      {
       "label": "The Mennonites",
       "id": "tp_mennonitesBtn",
       "title": "The Mennonites — Menno Simons, the Old Orders of Waterloo and the church of the South"
      },
      {
       "label": "The Amish",
       "id": "tp_amishBtn",
       "title": "The Amish — Jakob Ammann, the Ordnung and the church in the house"
      },
      {
       "label": "The Quakers",
       "id": "tp_quakersBtn",
       "title": "The Quakers — the Religious Society of Friends"
      },
      {
       "label": "The Latter-day Saints",
       "id": "tp_latterdaysaintsBtn",
       "title": "The Latter-day Saints — Joseph Smith, the plates and the trek west"
      },
      {
       "label": "Rastafari",
       "id": "tp_rastafariBtn",
       "title": "Rastafari — the crowned king, the yard and the drum, from Pinnacle to the world"
      },
      {
       "label": "Vodou, Santería and Candomblé",
       "id": "tp_afroatlanticBtn",
       "title": "Vodou, Santería and Candomblé — the lwa, the orishas and the great houses of Bahia"
      },
      {
       "label": "Christian Mysticism",
       "id": "tp_christianmysticismBtn",
       "title": "Christian Mysticism — the mystics' way through the dark night and the cloud of unknowing, the still prayer of hesychasm, and union in this life"
      },
      {
       "label": "Islam",
       "id": "tp_islamBtn",
       "title": "Islam — the Qur'an, the five pillars, sharia, Sunni and Shia, and what the tradition is arguing about"
      },
      {
       "label": "Sufism",
       "id": "tp_sufismBtn",
       "title": "Sufism — the mystical heart of Islam, the path of divine love"
      },
      {
       "label": "Hermeticism & Gnosticism",
       "id": "tp_hermeticBtn",
       "title": "Hermeticism & Gnosticism — the demiurge and the spark, as above so below, alchemy, and the occult revival"
      },
      {
       "label": "The Bahá'í Faith",
       "id": "tp_bahaiBtn",
       "title": "The Bahá'í Faith — progressive revelation, one humanity, an elected order with no clergy, and the persecution in Iran"
      },
      {
       "label": "Hinduism",
       "id": "tp_hinduismBtn",
       "title": "Hinduism — dharma and karma, Brahman and self, the gods, the four paths, and caste"
      },
      {
       "label": "Advaita Vedanta",
       "id": "tp_advaitaBtn",
       "title": "Advaita Vedanta — not two: Brahman and the self, maya, the two levels of truth, and the method"
      },
      {
       "label": "Buddhism",
       "id": "tp_buddhismBtn",
       "title": "Buddhism — the four truths, the eightfold path, no-self, and the schools that grew from them"
      },
      {
       "label": "Zen",
       "id": "tp_zenBtn",
       "title": "Zen — Chan, Seon, Thien and Zen, from the flower to the cushion"
      },
      {
       "label": "The Gateless Gate",
       "id": "gatelessBtn",
       "title": "The Gateless Gate — the Wumenguan of 1228, its forty-eight cases word for word in Chinese, beside an English translation made for Kaja"
      },
      {
       "label": "Tibetan Buddhism",
       "id": "tp_tibetanbuddhismBtn",
       "title": "Tibetan Buddhism — the lamas, the stages of the path and the exile"
      },
      {
       "label": "Jainism",
       "id": "tp_jainismBtn",
       "title": "Jainism — ahimsa taken all the way down, karma as matter, many-sidedness, and the fast unto death"
      },
      {
       "label": "Sikhism",
       "id": "tp_sikhismBtn",
       "title": "Sikhism — one formless God, the ten Gurus, the scripture that is the Guru, and the Khalsa"
      },
      {
       "label": "Taoism",
       "id": "tp_taoismBtn",
       "title": "Taoism — the Tao and the Te, wu wei, inner alchemy, and the religion behind the philosophy"
      },
      {
       "label": "Confucianism",
       "id": "tp_confucianismBtn",
       "title": "Confucianism — ren and li, the family, the examinations, and the argument about human nature"
      },
      {
       "label": "Shinto",
       "id": "tp_shintoBtn",
       "title": "Shinto — the kami, the shrine, purity rather than sin, and the state cult of 1868 to 1945"
      },
      {
       "label": "Zoroastrianism",
       "id": "tp_zoroastrianBtn",
       "title": "Zoroastrianism — one of the world's oldest faiths: fire, light, good and evil"
      },
      {
       "label": "The Yazidis",
       "id": "tp_yazidisBtn",
       "title": "The Yazidis — the Peacock Angel, Lalish and a people who survived"
      },
      {
       "label": "The Druze",
       "id": "tp_druzeBtn",
       "title": "The Druze — the call of 1017, the knowing and the mountain"
      },
      {
       "label": "The Mandaeans",
       "id": "tp_mandaeansBtn",
       "title": "The Mandaeans — living water, John the Baptist and the world of light"
      },
      {
       "label": "Monasticism, East and West",
       "id": "tp_monasticismBtn",
       "title": "Monasticism, East and West — the robe, the rule and the hours, East and West"
      },
      {
       "label": "Prayer",
       "id": "tp_prayerBtn",
       "title": "Prayer — praise, thanks, asking and lament across the faiths"
      },
      {
       "label": "Sacred Music",
       "id": "tp_sacredmusicBtn",
       "title": "Sacred Music — chant, cantillation, hymn and the concert hall"
      },
      {
       "label": "Pilgrimage",
       "id": "tp_pilgrimageBtn",
       "title": "Pilgrimage — the road to holy places and the road home"
      },
      {
       "label": "Shamanism",
       "id": "tp_shamanismBtn",
       "title": "Shamanism — the one who travels between worlds, how the call comes, the drum, and what the work is for"
      },
      {
       "label": "Indigenous & Animist Traditions",
       "id": "tp_indigenousBtn",
       "title": "Indigenous & Animist Traditions — land as kin, the ancestors, oral law, and the limits of the category"
      },
      {
       "label": "Paganism",
       "id": "tp_paganBtn",
       "title": "Paganism — the old nature religions and their modern revival"
      },
      {
       "label": "The Druids",
       "id": "tp_druidsBtn",
       "title": "The Druids — the priest-philosophers of the Celtic world, ancient and modern"
      },
      {
       "label": "Norse Mythology",
       "id": "tp_norseBtn",
       "title": "Norse Mythology — Odin, Thor, the Nine Worlds, Ragnarök"
      },
      {
       "label": "Theosophy",
       "id": "tp_theosophyBtn",
       "title": "Theosophy — Blavatsky, Olcott and the Masters, from New York to Adyar"
      },
      {
       "label": "Rudolf Steiner",
       "id": "tp_steinerBtn",
       "title": "Rudolf Steiner — Anthroposophy, Waldorf education, biodynamics"
      },
      {
       "label": "Astrology",
       "id": "tp_astrologyBtn",
       "title": "Astrology — the ancient symbolic language of the sky"
      },
      {
       "label": "Apophatic Theology: Saying What the Source Is Not",
       "id": "tp_apophaticBtn",
       "title": "Apophatic Theology: Saying What the Source Is Not — approaching the source by saying what it is not, across many traditions"
      },
      {
       "label": "William James and the Varieties of Religious Experience",
       "id": "tp_jamesvarietiesBtn",
       "title": "William James and the Varieties of Religious Experience — william James's classic study of religious experience, and what it still offers"
      },
      {
       "label": "Mystical Experience Across Traditions",
       "id": "tp_mysticexpBtn",
       "title": "Mystical Experience Across Traditions — what people report and what research finds. Rolland's oceanic feeling and Freud's reply, James's four marks, Bucke's flame-coloured cloud and cosmic consciousness in London, Ontario, Hardy's question and a third of Britons, Teresa's castle and al-Hallaj, Wordsworth's sense sublime, Stace's two types, Huxley's perennial philosophy and Katz's constructivism, the mysticism scale, the Good Friday experiment and its follow-up, psilocybin at Johns Hopkins, monks and nuns in the scanner and Carmelites in Montreal, the God helmet at Laurentian and its failed replication, Dostoevsky's ecstatic aura, children's spirituality, spiritual emergency, Eckhart, Porete and the Quakers' inner light"
      },
      {
       "label": "Gratitude Across the Traditions",
       "id": "tp_gratitudetradBtn",
       "title": "Gratitude Across the Traditions — thanks on waking, before meals and before all else"
      },
      {
       "label": "Unity and Oneness: The Mystics and the Physicists",
       "id": "tp_onenessBtn",
       "title": "Unity and Oneness: The Mystics and the Physicists — how mystics and physicists each came to say that everything is one, and where their claims part"
      },
      {
       "label": "Prayer and Intention Studies: What Has Been Tested and What Was Found",
       "id": "tp_prayerstudiesBtn",
       "title": "Prayer and Intention Studies: What Has Been Tested and What Was Found — what scientists have tested about prayer and intention, and what they found"
      },
      {
       "label": "The Origin of the Sacred",
       "id": "tp_sacredoriginBtn",
       "title": "The Origin of the Sacred — where the first signs of ritual and belief are found, and what they can and cannot say. Chimpanzees dancing at a waterfall and piling stones at trees, the grebes that gave biology the word ritual, play as the root of ceremony, the child buried with antlers at Qafzeh, the old man of La Chapelle and the faded flowers of Shanidar, the disputed graves of Homo naledi, plastered skulls kept at home, children who think rocks are pointy so animals can scratch, two modes of being religious, the echoing rock and paintings at Bon Echo, the python rock of the Tsodilo Hills, the stone wheels of the prairies, sacred trees, springs and mountains, and the sacred as a seed of culture"
      },
      {
       "label": "The Question of the Soul Across Cultures",
       "id": "tp_soulBtn",
       "title": "The Question of the Soul Across Cultures — how cultures across the world have understood the soul, and what science says about it"
      },
      {
       "label": "Śūnyatā: Emptiness in Buddhist Thought",
       "id": "tp_sunyataBtn",
       "title": "Śūnyatā: Emptiness in Buddhist Thought — emptiness in Buddhist thought"
      },
      {
       "label": "Plotinus and the One",
       "id": "tp_plotinusBtn",
       "title": "Plotinus and the One — plotinus's vision of the One, the source from which everything flows and to which it returns"
      },
      {
       "label": "Terminal Lucidity: Clarity Returning Before Death",
       "id": "tp_termlucidBtn",
       "title": "Terminal Lucidity: Clarity Returning Before Death — the clarity that sometimes returns to people with dementia shortly before they die"
      }
     ]
    },
    {
     "g": "art",
     "label": "Arts &amp; Letters",
     "collapsed": true,
     "items": [
      {
       "label": "World Mythology",
       "id": "tp_worldmythBtn",
       "title": "World Mythology — the sacred stories of the world side by side"
      },
      {
       "label": "The Novel and the Great Books",
       "id": "tp_greatbooksBtn",
       "title": "The Novel and the Great Books — a reader's map of the books people come back to"
      },
      {
       "label": "Poetry",
       "id": "tp_poetryBtn",
       "title": "Poetry — what a poem does that prose cannot"
      },
      {
       "label": "Language: How It Works",
       "id": "tp_languageBtn",
       "title": "Language: How It Works — how the world's seven thousand languages work"
      },
      {
       "label": "Languages in a Thousand Years",
       "id": "tp_languagesfutureBtn",
       "title": "Languages in a Thousand Years — drifting sounds, lasting words and revived tongues"
      },
      {
       "label": "Whistled Languages: Speech Carried Across Valleys",
       "id": "tp_whistledlangBtn",
       "title": "Whistled Languages: Speech Carried Across Valleys — Silbo Gomero, the bird village and whistled tones"
      },
      {
       "label": "Nicaraguan Sign Language: A Language Born in a Schoolyard",
       "id": "tp_nicaraguansignBtn",
       "title": "Nicaraguan Sign Language: A Language Born in a Schoolyard — deaf children in Managua made a language"
      },
      {
       "label": "Invented Languages",
       "id": "tp_inventedlangsBtn",
       "title": "Invented Languages — people have been making up languages for nearly a thousand years"
      },
      {
       "label": "How Stories Work",
       "id": "tp_storycraftBtn",
       "title": "How Stories Work — the craft under every story, fiction or true"
      },
      {
       "label": "Music: How to Listen",
       "id": "tp_musicwaysBtn",
       "title": "Music: How to Listen — what music is made of and how to hear more of it"
      },
      {
       "label": "Theatre and Dance",
       "id": "tp_theatredanceBtn",
       "title": "Theatre and Dance — the live arts, from Athens to the powwow",
       "also": [
        "theater"
       ]
      },
      {
       "label": "Puppetry",
       "id": "tp_puppetryBtn",
       "title": "Puppetry — wayang, bunraku, Punch and the Muppets"
      },
      {
       "label": "Lullabies",
       "id": "tp_lullabiesBtn",
       "title": "Lullabies — cradle songs, dark words and a universal sound"
      },
      {
       "label": "Art History: How to Look",
       "id": "tp_arthistoryBtn",
       "title": "Art History: How to Look — how to look at a picture, from the caves to the gallery"
      },
      {
       "label": "Architecture",
       "id": "tp_architectureBtn",
       "title": "Architecture — how to read a building, from huts to cathedrals"
      },
      {
       "label": "Film",
       "id": "tp_filmBtn",
       "title": "Film — how moving pictures work on us"
      },
      {
       "label": "Photography",
       "id": "tp_photographyBtn",
       "title": "Photography — how a camera turns light into a picture"
      },
      {
       "label": "The Sound of Bells",
       "id": "tp_bellsBtn",
       "title": "The Sound of Bells — how bells are cast and tuned and what they have been made to say"
      },
      {
       "label": "Folktales and Fairy Tales",
       "id": "tp_fairytalesBtn",
       "title": "Folktales and Fairy Tales — cinderella in China a thousand years before Disney, the Grimms and their storytellers, the tales told by firelight to grown-ups, and why the oldest of them may be older than writing"
      },
      {
       "label": "Under the Big Top",
       "id": "tp_circusBtn",
       "title": "Under the Big Top — the circus, the stage magician and the variety show"
      },
      {
       "label": "A History of Perfume",
       "id": "tp_perfumeBtn",
       "title": "A History of Perfume — how people have made and worn scent"
      },
      {
       "label": "Tattoos",
       "id": "tp_tattoosBtn",
       "title": "Tattoos — Ötzi, tatau, kakiniit and the ink that stays"
      },
      {
       "label": "Poisonous Cosmetics",
       "id": "tp_toxiccosmeticsBtn",
       "title": "Poisonous Cosmetics — white lead, belladonna and Lash Lure"
      },
      {
       "label": "Colour and Dye",
       "id": "tp_dyesBtn",
       "title": "Colour and Dye — where the colours of cloth and paint came from",
       "also": [
        "color"
       ]
      },
      {
       "label": "Fireworks and Kites",
       "id": "tp_skyplayBtn",
       "title": "Fireworks and Kites — the two oldest ways of playing with the sky"
      },
      {
       "label": "Knots",
       "id": "tp_knotsBtn",
       "title": "Knots — khipu, Kelvin's atoms and tangled cords"
      },
      {
       "label": "The Mathematics of Origami",
       "id": "tp_origamiBtn",
       "title": "The Mathematics of Origami — trisecting angles and folding satellites"
      },
      {
       "label": "The Crossword",
       "id": "tp_crosswordtabBtn",
       "title": "The Crossword — how a Christmas filler became a habit for half the world"
      },
      {
       "label": "Juggling and Mathematics",
       "id": "tp_jugglingBtn",
       "title": "Juggling and Mathematics — Shannon, siteswap and the juggler's brain"
      },
      {
       "label": "Games People Play",
       "id": "tp_gamesBtn",
       "title": "Games People Play — board and card games from the Royal Game of Ur to Catan"
      },
      {
       "label": "The Toy Box",
       "id": "tp_toysBtn",
       "title": "The Toy Box — where toys came from and what became of them"
      }
     ]
    },
    {
     "g": "kn",
     "label": "Knowledge",
     "collapsed": true,
     "items": [
      {
       "label": "Geography",
       "id": "tp_geographyBtn",
       "title": "Geography — physical, human, and the systems of place"
      },
      {
       "label": "Canadian Geography",
       "id": "tp_canadaBtn",
       "title": "Canadian Geography — the land, regions, climate and peoples of Canada"
      },
      {
       "label": "Weather &amp; Climatology",
       "id": "tp_weatherBtn",
       "title": "Weather &amp; Climatology — the atmosphere and the long patterns of climate"
      },
      {
       "label": "Meteorology",
       "id": "tp_meteorologyBtn",
       "title": "Meteorology — how weather works and how it is forecast"
      },
      {
       "label": "Water",
       "id": "tp_waterBtn",
       "title": "Water — the strange molecule all life depends on, the oceans and fresh water, the water in our bodies, and what is still unknown"
      },
      {
       "label": "Space",
       "id": "tp_spaceBtn",
       "title": "Space — the cosmos, the solar system, and how we explore it"
      },
      {
       "label": "Tech in Space",
       "id": "tp_spacetechBtn",
       "title": "Tech in Space — rockets, satellites, and what Elon Musk is building"
      },
      {
       "label": "The Mycelium Singularity",
       "id": "tp_myceliumBtn",
       "title": "The Mycelium Singularity — the real science of fungal networks, then the idea of a fungal intelligence and where the word singularity came from"
      },
      {
       "label": "Vitamins & Minerals",
       "id": "tp_vitaminsBtn",
       "title": "Vitamins & Minerals — what the body needs, what the evidence supports, and what the shelf is selling"
      },
      {
       "label": "Bread, Beer and Wine",
       "id": "tp_breadbeerwineBtn",
       "title": "Bread, Beer and Wine — a flatbread baked before farming, the oldest wine country in the world, the insect that nearly ended French wine, the Bavarian law on beer, Canada's dry years, icewine from Niagara, and the loaf that was sliced"
      },
      {
       "label": "Coffee and Tea",
       "id": "tp_coffeeteaBtn",
       "title": "Coffee and Tea — the two drinks the world wakes up to"
      },
      {
       "label": "Candy and Sweets",
       "id": "tp_sweetsBtn",
       "title": "Candy and Sweets — how sugar became candy"
      },
      {
       "label": "Clothing",
       "id": "tp_clothingBtn",
       "title": "Clothing — why people started wearing clothes, what the Iceman wore, where cotton, wool, linen and blue jeans came from, how clothes keep a body warm, and what they say about the people wearing them"
      },
      {
       "label": "Hair",
       "id": "tp_hairBtn",
       "title": "Hair — what hair is and how people have cut, shaved, covered, powdered and argued over it"
      },
      {
       "label": "Teeth and Dentists",
       "id": "tp_teethBtn",
       "title": "Teeth and Dentists — how people have lived with their teeth"
      },
      {
       "label": "Deaf Worlds",
       "id": "tp_deafworldsBtn",
       "title": "Deaf Worlds — the history of Deaf people and their languages"
      }
     ]
    },
    {
     "g": "sl",
     "label": "Society, Law &amp; Money",
     "collapsed": true,
     "items": [
      {
       "label": "Economics",
       "id": "tp_economicsBtn",
       "title": "Economics: How Economies Work — how markets, money and growth work, what governments do, what economists argue about, and the popular myths"
      },
      {
       "label": "Insurance Born in a Coffee House",
       "id": "tp_lloydsBtn",
       "title": "Insurance Born in a Coffee House — Edward Lloyd's coffee house and the underwriters"
      },
      {
       "label": "Tipping",
       "id": "tp_tippingBtn",
       "title": "Tipping — vails, Pullman porters and what tips measure"
      },
      {
       "label": "Queues and Queuing Theory",
       "id": "tp_queuingBtn",
       "title": "Queues and Queuing Theory — Erlang, Little's law and the feel of a wait"
      },
      {
       "label": "Daylight Saving Time",
       "id": "tp_daylightsavingBtn",
       "title": "Daylight Saving Time — Port Arthur, 1908, and the twice-yearly argument"
      },
      {
       "label": "Lotteries",
       "id": "tp_lotteriesBtn",
       "title": "Lotteries — town walls, the Serpent and a 6/49 ticket"
      },
      {
       "label": "The Weekend",
       "id": "tp_weekendBtn",
       "title": "The Weekend — Saint Monday, Ford and the four-day week"
      },
      {
       "label": "How Retirement Was Invented",
       "id": "tp_retireinventedBtn",
       "title": "How Retirement Was Invented — Bismarck, Old Age Security and Freedom 55"
      },
      {
       "label": "The Invention of the Teenager",
       "id": "tp_teenagerBtn",
       "title": "The Invention of the Teenager — storm and stress, Seventeen and Elvis in Toronto"
      },
      {
       "label": "Law in Canada",
       "id": "tp_canadalawBtn",
       "title": "Law in Canada — how the legal system works, criminal and civil law, the Charter and the courts, and the law an ordinary person is likely to meet"
      },
      {
       "label": "Where to Turn: Help in Ontario and Canada",
       "id": "tp_whereturnBtn",
       "title": "Where to Turn: Help in Ontario and Canada — the help on offer, and how to reach it"
      },
      {
       "label": "Conflict, Negotiation and Mediation",
       "id": "tp_negotiationBtn",
       "title": "Conflict, Negotiation and Mediation — settling disputes so both sides can live with the result"
      },
      {
       "label": "How Canada Is Governed",
       "id": "tp_canadagovBtn",
       "title": "How Canada Is Governed — how power works in Canada, from the Crown and Parliament to the provinces and the local council, elections and the public service"
      },
      {
       "label": "Political Philosophy",
       "id": "tp_politicalphilBtn",
       "title": "Political Philosophy — the traditions, with the best objection beside each"
      },
      {
       "label": "Ethics",
       "id": "tp_ethicsBtn",
       "title": "Ethics: The Moral Theories and the Hard Cases — the main ways of thinking about right and wrong, from consequences and duties to virtue, care and natural law, and the hard cases argued through"
      },
      {
       "label": "Human Societies",
       "id": "tp_societiesBtn",
       "title": "Human Societies: Anthropology and Sociology — what humans are like in groups, from the band to the small Ontario town"
      },
      {
       "label": "Cities: How They Work",
       "id": "tp_citiesBtn",
       "title": "Cities: How They Work — traffic, transit, snow, heat and who pays"
      },
      {
       "label": "Sport in Canada: Hockey, Lacrosse, Curling and the Games People Play",
       "id": "tp_sportBtn",
       "title": "Sport in Canada: Hockey, Lacrosse, Curling and the Games People Play — the country's games and where they came from"
      },
      {
       "label": "Taxes in Canada",
       "id": "tp_canadataxBtn",
       "title": "Taxes in Canada — how the system works, what a household meets, and the disputes"
      },
      {
       "label": "Retirement in Canada",
       "id": "tp_retirementBtn",
       "title": "Retirement in Canada — the public pensions, the private savings, the timing questions and the life after work"
      },
      {
       "label": "Wills, Estates &amp; Powers of Attorney",
       "id": "tp_estatesBtn",
       "title": "Wills, Estates and Powers of Attorney — what happens to a person's affairs at incapacity and death in Ontario"
      },
      {
       "label": "Insurance",
       "id": "tp_insuranceBtn",
       "title": "Insurance — how sharing risk works, the kinds a household comes across, car insurance in Ontario, making a claim, the industry, and the myths"
      },
      {
       "label": "Caring for Someone: When a Parent or Partner Needs Looking After",
       "id": "tp_caringBtn",
       "title": "Caring for Someone: When a Parent or Partner Needs Looking After — looking after a parent, a partner or a grown child"
      },
      {
       "label": "Small Business in Ontario",
       "id": "tp_smallbizBtn",
       "title": "Starting and Running a Small Business in Ontario — setting it up and registering, money and customers, risk and hiring, and how to step away when the time comes"
      },
      {
       "label": "Teaching &amp; Retreat Design",
       "id": "tp_teachingBtn",
       "title": "Teaching, Facilitation and Retreat Design — how people learn, designing a course, holding a room, designing a retreat"
      },
      {
       "label": "Public Speaking",
       "id": "tp_speakingBtn",
       "title": "Public Speaking — getting past the fear, shaping a talk and delivering it, persuading people fairly, and what the tradition and the research teach"
      },
      {
       "label": "Crime and Punishment",
       "id": "tp_crimeBtn",
       "title": "Crime and Punishment — the first police, the penitentiary meant to reform by silence, Canada's last hangings, why crime rose and then fell, and what the evidence says works"
      },
      {
       "label": "Housing and Homelessness",
       "id": "tp_housingBtn",
       "title": "Housing and Homelessness — how Canada housed itself after the war, why homes became so hard to afford, who ends up without one, and what has been tried that works"
      }
     ]
    },
    {
     "g": "prac",
     "label": "Practical Skills",
     "collapsed": true,
     "items": [
      {
       "label": "Home Repair and Maintenance",
       "id": "tp_homerepairBtn",
       "title": "Home Repair and Maintenance — how a house works and how it is kept"
      },
      {
       "label": "Woodworking and Hand Tools",
       "id": "tp_woodworkingBtn",
       "title": "Woodworking and Hand Tools — making and mending things in wood"
      },
      {
       "label": "Cars: How They Work and How to Look After One",
       "id": "tp_carcareBtn",
       "title": "Cars: How They Work and How to Look After One — under the hood, the warning lights and the mechanic's bill"
      },
      {
       "label": "First Aid and Emergency Care",
       "id": "tp_firstaidBtn",
       "title": "First Aid and Emergency Care — what the recognised courses teach, described"
      },
      {
       "label": "Strength, Fitness and Training in Middle Age",
       "id": "tp_strengthBtn",
       "title": "Strength, Fitness and Training in Middle Age — what the evidence says about exercise after forty-five"
      },
      {
       "label": "Nutrition: The Evidence",
       "id": "tp_nutritionBtn",
       "title": "Nutrition: The Evidence — what diet science knows and how it knows it"
      },
      {
       "label": "The Vegetable Garden",
       "id": "tp_vegplotBtn",
       "title": "The Vegetable Garden — growing food in southern Ontario"
      },
      {
       "label": "Cybersecurity and Privacy for Ordinary People",
       "id": "tp_cybersafeBtn",
       "title": "Cybersecurity and Privacy for Ordinary People — keeping a digital life safe without being an expert"
      },
      {
       "label": "Energy Systems: The Grid, Nuclear, Renewables",
       "id": "tp_energygridBtn",
       "title": "Energy Systems: The Grid, Nuclear, Renewables — how the power reaches the wall"
      }
     ]
    },
    {
     "g": "sg",
     "label": "Simplicity &amp; the Good Life",
     "collapsed": true,
     "items": [
      {
       "label": "People Are Simple",
       "id": "tp_simpleBtn",
       "title": "People Are Simple — what people really need and how little the rest adds, why we reach for more and what that costs, the old wisdom of enough, the fair case for wanting more, and the shape of a simpler life"
      },
      {
       "label": "Minimalism",
       "id": "tp_minimalismBtn",
       "title": "Minimalism — from the artists and composers of the 1960s to the decluttering years, what less is more means in art, design and the Japanese love of emptiness, and what people who live it really report"
      },
      {
       "label": "The Good Life",
       "id": "tp_goodlifeBtn",
       "title": "The Good Life — what it means to live well, as thinkers from Aristotle and Mill to Tolstoy, Sen and Nussbaum have seen it, and what the long studies of happiness found"
      },
      {
       "label": "The Ancient Schools of Enough",
       "id": "tp_enoughBtn",
       "title": "The Ancient Schools of Enough — what the old teachers, from Socrates and the Buddha to Confucius and the rabbis, said about wanting less"
      },
      {
       "label": "Plain Living",
       "id": "tp_plainlivingBtn",
       "title": "Plain Living — the religious traditions of living simply, from the desert hermits and Francis to the Amish, the Quakers, the Sufis and the Sikh langar"
      },
      {
       "label": "Walden and After",
       "id": "tp_waldenBtn",
       "title": "Walden and After — Thoreau and those who came after him, from Ruskin, Tolstoy and Gandhi to the back-to-the-land years and the simple-living movement, and what came of it"
      },
      {
       "label": "Work and Craft",
       "id": "tp_craftBtn",
       "title": "Work and Craft — work as a curse and as a calling, the guild and the apprentice, what the factory did to work, the mind of a craftsman, the case for working less, and today's makers and repairers"
      },
      {
       "label": "The Small Circle and the Commons",
       "id": "tp_commonsBtn",
       "title": "The Small Circle and the Commons — how many people one person can really know, life in the village, the gift and mutual aid, how shared land can be cared for together, and the places and duties that hold a community together"
      },
      {
       "label": "The Simple Life in Literature and Film",
       "id": "tp_simplelitBtn",
       "title": "The Simple Life in Literature and Film — the simple life as writers and filmmakers have pictured it, from Theocritus and Virgil to Tolstoy and Chekhov and the quiet films of Ozu and Perfect Days"
      },
      {
       "label": "Slow Living",
       "id": "tp_slowlivingBtn",
       "title": "Slow Living — how life sped up, and the movement that answered it"
      },
      {
       "label": "Hygge, Lagom and Friluftsliv",
       "id": "tp_nordicwaysBtn",
       "title": "Hygge, Lagom and Friluftsliv — three words from the North"
      },
      {
       "label": "Digital Minimalism",
       "id": "tp_digitalminBtn",
       "title": "Digital Minimalism — less on the screen, more in the day"
      },
      {
       "label": "Frugality",
       "id": "tp_frugalityBtn",
       "title": "Frugality — getting the most out of what one has"
      },
      {
       "label": "Small Houses",
       "id": "tp_smallhousesBtn",
       "title": "Small Houses — how big a home has grown, and how small one can be"
      },
      {
       "label": "The Garden",
       "id": "tp_gardenBtn",
       "title": "The Garden — the oldest made landscape, from paradise to the allotment"
      },
      {
       "label": "Mending and Making Do",
       "id": "tp_mendingBtn",
       "title": "Mending and Making Do — the long habit of keeping things going"
      },
      {
       "label": "Silence and Solitude",
       "id": "tp_silenceBtn",
       "title": "Silence and Solitude — quiet and being alone, chosen and not"
      },
      {
       "label": "Ikigai",
       "id": "tp_ikigaiBtn",
       "title": "Ikigai — a reason to live, in Japan and in what the world made of it"
      },
      {
       "label": "The Sabbath",
       "id": "tp_sabbathBtn",
       "title": "The Sabbath — a day of rest across the traditions"
      },
      {
       "label": "Living Seasonally",
       "id": "tp_seasonsBtn",
       "title": "Living Seasonally — living by the turning year"
      },
      {
       "label": "Possessions and the Home",
       "id": "tp_possessionsBtn",
       "title": "Possessions and the Home — what a home holds and why it fills"
      },
      {
       "label": "The Simple Table",
       "id": "tp_simpletableBtn",
       "title": "The Simple Table — food and the table, plainly kept"
      },
      {
       "label": "The Simple Body",
       "id": "tp_simplebodyBtn",
       "title": "The Simple Body — what a body needs, kept simple"
      },
      {
       "label": "The Shadow of Simplicity",
       "id": "tp_shadowBtn",
       "title": "The Shadow of Simplicity — what the critics of the simple life have said, and where they are right"
      },
      {
       "label": "Lives Lived Simply",
       "id": "tp_practiceBtn",
       "title": "Lives Lived Simply — a simpler life as the people who tried it have told it"
      }
     ]
    },
    {
     "g": "lw",
     "label": "The Living World",
     "collapsed": true,
     "items": [
      {
       "label": "The Animal Kingdom",
       "id": "tp_animalkingdomBtn",
       "title": "The Animal Kingdom — the whole family of animals, from sponges to whales"
      },
      {
       "label": "Ontario's Trees",
       "id": "tp_ontariotreesBtn",
       "title": "Ontario's Trees — knowing the trees by name"
      },
      {
       "label": "Wildflowers of Ontario",
       "id": "tp_wildflowersBtn",
       "title": "Wildflowers of Ontario — the flowers of woods, meadows and wetlands"
      },
      {
       "label": "Mushrooms and Other Fungi",
       "id": "tp_ontariofungiBtn",
       "title": "Mushrooms and Other Fungi — the kingdom underfoot"
      },
      {
       "label": "Canada's Wild Mammals",
       "id": "tp_cdnwildlifeBtn",
       "title": "Canada's Wild Mammals — the furred animals of woods, tundra and coast"
      },
      {
       "label": "Belugas of the St. Lawrence and the Churchill River",
       "id": "tp_belugasBtn",
       "title": "Belugas of the St. Lawrence and the Churchill River — Churchill's thousands and the St. Lawrence few"
      },
      {
       "label": "Ontario's Turtles, Snakes, Frogs and Salamanders",
       "id": "tp_herpsBtn",
       "title": "Ontario's Turtles, Snakes, Frogs and Salamanders — the cold-blooded half of Ontario's wild animals"
      },
      {
       "label": "Rocks, Minerals and Fossils of Ontario",
       "id": "tp_rocksBtn",
       "title": "Rocks, Minerals and Fossils of Ontario — the ground under a walker's boots"
      },
      {
       "label": "The Great Lakes",
       "id": "tp_greatlakesBtn",
       "title": "The Great Lakes — five inland seas"
      },
      {
       "label": "The North: Canada's Arctic",
       "id": "tp_arcticBtn",
       "title": "The North: Canada's Arctic — the land, the peoples and the change"
      },
      {
       "label": "Spring",
       "id": "tp_springBtn",
       "title": "Spring — the season of return"
      },
      {
       "label": "Summer",
       "id": "tp_summerBtn",
       "title": "Summer — the season of plenty and long light"
      },
      {
       "label": "Autumn",
       "id": "tp_autumnBtn",
       "title": "Autumn — the season of harvest and departure"
      },
      {
       "label": "Winter: The Science of Cold and Snow",
       "id": "tp_winterBtn",
       "title": "Winter: The Science of Cold and Snow — snow, ice and what the cold does"
      },
      {
       "label": "Winter: The Season",
       "id": "tp_winterseasonBtn",
       "title": "Winter: The Season — winter as people have lived it"
      },
      {
       "label": "January",
       "id": "tp_januaryBtn",
       "title": "January — the month of the two-faced god of doorways"
      },
      {
       "label": "February",
       "id": "tp_februaryBtn",
       "title": "February — the month of cleansing and the leap day"
      },
      {
       "label": "March",
       "id": "tp_marchBtn",
       "title": "March — the month of Mars and the old new year"
      },
      {
       "label": "April",
       "id": "tp_aprilBtn",
       "title": "April — the opening month"
      },
      {
       "label": "May",
       "id": "tp_mayBtn",
       "title": "May — the month of Maia and the three milkings"
      },
      {
       "label": "June",
       "id": "tp_juneBtn",
       "title": "June — juno's month and the longest days"
      },
      {
       "label": "July",
       "id": "tp_julyBtn",
       "title": "July — the month that took a man's name"
      },
      {
       "label": "August",
       "id": "tp_augustBtn",
       "title": "August — the emperor's month"
      },
      {
       "label": "September",
       "id": "tp_septemberBtn",
       "title": "September — the seventh month that came ninth"
      },
      {
       "label": "October",
       "id": "tp_octoberBtn",
       "title": "October — the eighth month that came tenth"
      },
      {
       "label": "November",
       "id": "tp_novemberBtn",
       "title": "November — the ninth month that came eleventh"
      },
      {
       "label": "December",
       "id": "tp_decemberBtn",
       "title": "December — the tenth month that came last"
      },
      {
       "label": "Living with Animals: Dogs, Cats and the Bond",
       "id": "tp_petsBtn",
       "title": "Living with Animals: Dogs, Cats and the Bond — dogs, cats and the bond"
      },
      {
       "label": "Animal Cultures: Dialects, Traditions, Grudges",
       "id": "tp_animalcultureBtn",
       "title": "Animal Cultures: Dialects, Traditions, Grudges — traditions animals learn from each other and pass on, from whale songs to crow grudges"
      },
      {
       "label": "Animal Grief and What It Suggests",
       "id": "tp_animalgriefBtn",
       "title": "Animal Grief and What It Suggests — how animals respond to the death of companions, and what it may say about their inner lives"
      },
      {
       "label": "Animal Minds: How Far Consciousness Reaches",
       "id": "tp_animalmindsBtn",
       "title": "Animal Minds: How Far Consciousness Reaches — which other animals have minds, and what it might be like to be one of them"
      },
      {
       "label": "How Animals Talk",
       "id": "tp_animaltalkBtn",
       "title": "How Animals Talk — almost every animal signals, and the question is what any of it amounts to. Signals against cues, Hockett's checklist, von Frisch's waggle dance and the radar experiment that settled the argument about it, vervet alarm calls played from hidden speakers, prairie dogs and the detail question, song learned in a critical period and a sparrow's new ending spreading across Canada, humpback songs that change together and sperm whale clans, signature whistles as names, Washoe, Nim, Kanzi and what the ape projects really showed, Alex the parrot answering questions, pheromones, flashing fireflies and vibration, the handicap principle and the drongo's lies, the honeyguide and the call that doubles its help, machines listening at scale, what animals seem never to do, and the distance that remains"
      },
      {
       "label": "Bioluminescence: The Living Light of the Deep",
       "id": "tp_biolumBtn",
       "title": "Bioluminescence: The Living Light of the Deep — light made by living things, from fireflies and glow-worms to the depths of the sea"
      },
      {
       "label": "Crows, Parrots and the Bird Brain",
       "id": "tp_birdbrainsBtn",
       "title": "Crows, Parrots and the Bird Brain — crows that bend wire into hooks, ravens that plan for tomorrow, jays that remember who watched them hide food, and parrots that count, all with brains the size of a walnut"
      },
      {
       "label": "How Birds Learn to Sing",
       "id": "tp_birdsongBtn",
       "title": "How Birds Learn to Sing — young songbirds learn to sing much as infants learn to speak. Calls and songs, the two-sided syrinx and a thrush in harmony with itself, the oldest syrinx from Antarctica, Marler's sparrow dialects and the sensitive period, subsong as babbling, Konishi's deafened birds, Nottebohm's song system and the canary's new neurons, the zebra finch's clock in HVC and the cooling experiment, songs replayed in sleep and worse each morning, FOXP2 from the KE family to Area X, Thorpe's spectrograph, a honeyeater losing its song, the white-throated sparrow's new ending sweeping Canada, lyrebirds, marsh warblers and Mozart's starling, female song and duetting wrens, repertoires and the dawn chorus, and cowbird passwords"
      },
      {
       "label": "Mimicry and Camouflage",
       "id": "tp_camouflageBtn",
       "title": "Mimicry and Camouflage — how animals vanish into their backgrounds, change colour in a heartbeat, turn white for winter and pass themselves off as something else, and how painters and navies learned from them"
      },
      {
       "label": "The Deep Biosphere: Life Kilometres Down in Rock",
       "id": "tp_deepbioBtn",
       "title": "The Deep Biosphere: Life Kilometres Down in Rock — the microbes that live kilometres down in rock, without sunlight, on a slow clock",
       "also": [
        "kilometers"
       ]
      },
      {
       "label": "The Oldest Water in the World",
       "id": "tp_oldestwaterBtn",
       "title": "The Oldest Water in the World — a billion years in the rock under Timmins"
      },
      {
       "label": "Deep-Sea Giants and the Creatures Barely Seen",
       "id": "tp_deepgiantsBtn",
       "title": "Deep-Sea Giants and the Creatures Barely Seen — giant and colossal squid, oarfish longer than a bus, and the strange animals of the deep sea that people have only begun to glimpse alive"
      },
      {
       "label": "A Dog's Nose: The World in Smell",
       "id": "tp_dognoseBtn",
       "title": "A Dog's Nose: The World in Smell — how a dog's nose takes in the world, telling which way a person walked from a handful of footprints, finding people under avalanches and drugs in luggage, and smelling the passing of time"
      },
      {
       "label": "The Smell of Illness",
       "id": "tp_illnesssmellBtn",
       "title": "The Smell of Illness — what a sick person smells like, and who can tell"
      },
      {
       "label": "Dolphins: Names, Minds and Lives in the Sea",
       "id": "tp_dolphinsBtn",
       "title": "Dolphins: Names, Minds and Lives in the Sea — dolphins that invent their own names and answer to them, remember old friends after twenty years apart, form alliances within alliances and fish side by side with people"
      },
      {
       "label": "Echolocation: Seeing With Sound",
       "id": "tp_echolocationBtn",
       "title": "Echolocation: Seeing With Sound — bats, whales and people who hear the shape of a room. Spallanzani's blinded bats and Jurine's wax, Griffin and Galambos with Pierce's detector, calls, echoes and the feeding buzz, horseshoe bats correcting for Doppler, calls louder than a jet and bats that whisper, Suga's maps of distance, Nagel's bat, moth ears, tiger moth jamming, luna moth tails and stealthy scales, oilbirds and swiftlets in caves, dolphins in blindfolds and the melon, sperm whale clicks, beaked whales two kilometres down, Daniel Kish and the visual cortex at Western, facial vision unmasked, ten weeks of training, Braille in the visual cortex, the Sonicguide and the BrainPort, Fessenden's iceberg echo, medical ultrasound, sonar and strandings, ship slowdowns for killer whales, white-nose syndrome and wind turbines"
      },
      {
       "label": "Elephants: Memory, Family and Mourning",
       "id": "tp_elephantsBtn",
       "title": "Elephants: Memory, Family and Mourning — families led by old matriarchs who remember droughts from decades before, calls that travel through the ground, names for one another, and the way elephants linger over their dead"
      },
      {
       "label": "Life at the Extremes: Boiling Vents and Frozen Lakes",
       "id": "tp_extremophilesBtn",
       "title": "Life at the Extremes: Boiling Vents and Frozen Lakes — the microbes that thrive in boiling springs, acid rivers, brine, ice and radiation, and what they say about where else life might be found"
      },
      {
       "label": "The First Eyes and the Arms Race That Followed",
       "id": "tp_firsteyesBtn",
       "title": "The First Eyes and the Arms Race That Followed — half a billion years ago, animals began to see each other, and nothing was the same again. Darwin's confession about the eye and his answer, the model of four hundred thousand generations, opsins older than eyes, a single cell with a lens, the box jellyfish with twenty-four eyes and no brain, the oldest fossil eye from Estonia, sixteen thousand lenses from Kangaroo Island, the Cambrian explosion and the light switch theory, Walcott's Burgess Shale and Opabinia's five eyes, Anomalocaris assembled from three mistaken animals, the first bite marks, burrowing and iridescent Wiwaxia, trilobite eyes of calcite and lenses that corrected themselves, blind cavefish, eyes invented forty times and the Pax6 switch, scallop mirrors, chiton eyes of rock and mantis shrimp colours, the backward-wired human eye, and seeing as a seed of minds"
      },
      {
       "label": "The First Trees and the Forests That Changed the Air",
       "id": "tp_firsttreesBtn",
       "title": "The First Trees and the Forests That Changed the Air — nearly four hundred million years ago, plants first rose high above the ground, and the planet was never the same. The stumps of Gilboa and the palm-like Wattieza, Archaeopteris the first modern tree, a forest floor in a Cairo quarry, trees invented again and again, roots that fed dead zones in the sea, forests that drew down carbon and brought on an ice age, oxygen at its highest and a world quick to burn, the making of soil, the scale trees and coal of the Carboniferous, the fungi-and-coal argument, Arthropleura and the griffinflies, the collapse of the rainforests, the first seeds and the conifers, whether the Amazon is really the Earth's lungs, Canada's forests and carbon, trees that live for thousands of years, and the forest as a seed of the world to come"
      },
      {
       "label": "How Flowers Conquered the World",
       "id": "tp_flowersBtn",
       "title": "How Flowers Conquered the World — flowering plants arrived late in the history of the land and took it over. Darwin's abominable mystery, the first pollen, Archaefructus and the underwater Montsechia, molecular clocks older than the fossils, Amborella the sister to all flowers, seeds in a vessel and the double fertilization that gives people bread and rice, leaves that became petals and the genes behind double roses, the invention of fruit, why flowering plants won, scorpionflies and moths that pollinated before flowers, the first bee in amber, bees that see ultraviolet and sense electricity, orchids that lie and flowers that smell of death, skunk cabbage that makes its own heat, hummingbird and bat flowers, rainforests built after the asteroid, the grasses that feed humanity, tulip mania, and the colour flowers brought to the land"
      },
      {
       "label": "Animals That Freeze Solid and Thaw Out Alive",
       "id": "tp_freezethawBtn",
       "title": "Animals That Freeze Solid and Thaw Out Alive — frogs that freeze through with their hearts stopped, insects cold enough to turn to glass, fish with antifreeze in their blood, and what they may teach medicine"
      },
      {
       "label": "Honest Signals and Lies",
       "id": "tp_honestsignalsBtn",
       "title": "Honest Signals and Lies — if lying were free, signals would collapse"
      },
      {
       "label": "Insect Minds: Bees That Play and Count",
       "id": "tp_insectmindsBtn",
       "title": "Insect Minds: Bees That Play and Count — what bees, ants and flies can do with tiny brains, and whether they might feel"
      },
      {
       "label": "The First Life on Land",
       "id": "tp_landlifeBtn",
       "title": "The First Life on Land — for billions of years the continents were bare while the seas teemed. How life came ashore"
      },
      {
       "label": "Evolution's Great Leaps",
       "id": "tp_leapsBtn",
       "title": "Evolution's Great Leaps — for two billion years life was single simple cells. Then came the rare leaps that made everything else possible"
      },
      {
       "label": "Metamorphosis",
       "id": "tp_metamorphBtn",
       "title": "Metamorphosis — a caterpillar seals itself inside a case, and a butterfly comes out. A tadpole loses its tail and climbs onto land. A transparent leaf in the ocean becomes an eel, and a flatfish's eye walks across its head. How bodies take themselves apart and rebuild"
      },
      {
       "label": "The Great Migrations",
       "id": "tp_migrationBtn",
       "title": "The Great Migrations — terns that chase the summer from pole to pole, butterflies that relay across a continent, eels that return to a sea no one has seen them spawn in, and salmon that come home to die"
      },
      {
       "label": "Murmurations and How Flocks Decide",
       "id": "tp_murmurBtn",
       "title": "Murmurations and How Flocks Decide — how starlings, fish, insects and people move as one without a leader"
      },
      {
       "label": "Animals That Navigate by Stars, Smell and Magnetism",
       "id": "tp_navigationBtn",
       "title": "Animals That Navigate by Stars, Smell and Magnetism — how animals find their way across the planet by sun, stars, smell and the magnetic field"
      },
      {
       "label": "How New Species Are Born",
       "id": "tp_newspeciesBtn",
       "title": "How New Species Are Born — one stream of life divides into two that no longer rejoin. How it happens, watched in the wild"
      },
      {
       "label": "The Great Nightly Migration of the Oceans",
       "id": "tp_nightmigrationBtn",
       "title": "The Great Nightly Migration of the Oceans — the largest daily movement of animals on Earth, rising through the ocean every night"
      },
      {
       "label": "Octopus Minds: Intelligence That Evolved Separately",
       "id": "tp_octopusBtn",
       "title": "Octopus Minds: Intelligence That Evolved Separately — a mind that evolved entirely apart from ours, spread through eight thinking arms"
      },
      {
       "label": "The Oldest Living Things",
       "id": "tp_oldestlifeBtn",
       "title": "The Oldest Living Things — the oldest living things on Earth, from ancient pines and clones to centuries-old sharks"
      },
      {
       "label": "Pair Bonds in Animals",
       "id": "tp_pairbondsBtn",
       "title": "Pair Bonds in Animals — a small minority of animals live in pairs for years or for life, and people have always watched them for lessons about love. Why so few mammals pair at all and the two answers published in the same week, the oldest known wild bird and the mates she outlived, albatrosses whose divorce rate rises with the sea temperature, lizards that find the same partner every spring for twenty years, a Canadian biologist who watched seahorses greet each other each morning, mice whose fathers build nests because of a single gene, a pair of wolves in Yellowstone, two male penguins in Central Park and the children's book that followed, worms fused together for life, and how far animal pairs can teach anything about human ones"
      },
      {
       "label": "Parasites That Steer Their Hosts",
       "id": "tp_parasitesBtn",
       "title": "Parasites That Steer Their Hosts — ants that climb to their deaths at noon, crickets that leap into water, snails with pulsing eyes and rats that lose their fear of cats"
      },
      {
       "label": "How Plants Signal",
       "id": "tp_plantsignalsBtn",
       "title": "How Plants Signal — chemical alarms, electrical pulses and roots that respond. Darwin's root tip, the flytrap that counts to five, Burdon-Sanderson's leaf currents, a glowing calcium wave from a caterpillar's bite, Rhoades's willows and the talking trees of 1983, Karban's sagebrush and kin, corn calling wasps and roots calling nematodes, systemin and jasmonic acid, priming, root exudates, witchweed listening for its host, sea rocket recognizing siblings at McMaster, caterpillar vibrations and bee-sweetened nectar, plants that click, far-red light and florigen, winter remembered, the dropped mimosa, the plant intelligence debate, ultraviolet landing lights and deceiving orchids, push-pull in Kenya, and the Three Sisters"
      },
      {
       "label": "Regeneration",
       "id": "tp_regenBtn",
       "title": "Regeneration — a hydra cut in pieces becomes many hydras"
      },
      {
       "label": "Sharks: Older Than Trees",
       "id": "tp_sharksBtn",
       "title": "Sharks: Older Than Trees — fish that were already swimming before there were trees on land, survived four mass extinctions, and are now among the most threatened animals in the sea"
      },
      {
       "label": "Slime Moulds That Solve Mazes Without a Brain",
       "id": "tp_slimemouldBtn",
       "title": "Slime Moulds That Solve Mazes Without a Brain — brainless single cells that solve mazes, design networks and seem to learn",
       "also": [
        "molds"
       ]
      },
      {
       "label": "Spider Silk: The Thread Stronger Than Steel",
       "id": "tp_spidersilkBtn",
       "title": "Spider Silk: The Thread Stronger Than Steel — a thread spun from liquid protein at room temperature, weight for weight stronger than steel and tougher than Kevlar, which spiders use to catch prey, fly across oceans and build homes under water"
      },
      {
       "label": "Mass Strandings and Animals That Lose Their Way",
       "id": "tp_strandingsBtn",
       "title": "Mass Strandings and Animals That Lose Their Way — why hundreds of pilot whales swim onto a beach together, how navy sonar drove beaked whales ashore, whether solar storms confuse whales and pigeons, and the truth behind the lemmings that jumped off a cliff"
      },
      {
       "label": "Ant Colonies: The Superorganism",
       "id": "tp_superorganismBtn",
       "title": "Ant Colonies: The Superorganism — how millions of small, nearly blind insects with no leader find the shortest path, build bridges from their own bodies, farm, wage war and behave together like a single animal",
       "also": [
        "superorganizm"
       ]
      },
      {
       "label": "Symbiosis: The Partnerships That Built Life",
       "id": "tp_symbiosisBtn",
       "title": "Symbiosis: The Partnerships That Built Life — lichens that are three organisms at once, cells that swallowed bacteria and kept them, ants that farm fungus, and the partnerships without which most of life could not exist"
      },
      {
       "label": "Tardigrades, and What Survives the Void",
       "id": "tp_tardigradeBtn",
       "title": "Tardigrades, and What Survives the Void — the tiny water bears that can dry out, survive the extremes and come back to life"
      },
      {
       "label": "The Future of Evolution",
       "id": "tp_futureevoBtn",
       "title": "The Future of Evolution — human evolution has not stopped. Where it is going"
      },
      {
       "label": "Seed Keepers: Saving the Seeds That Feed the World",
       "id": "tp_seedkeepersBtn",
       "title": "Seed Keepers: Saving the Seeds That Feed the World — scientists who starved in besieged Leningrad rather than eat the seeds in their care, a vault in the Arctic permafrost, a seed bank in Saskatoon, and the families and Indigenous seed keepers who pass old varieties from hand to hand"
      },
      {
       "label": "Canola, the Plant Canada Made",
       "id": "tp_canolatabBtn",
       "title": "Canola, the Plant Canada Made — how two scientists bred a new crop, half a seed at a time"
      },
      {
       "label": "Eels and the Sargasso Sea",
       "id": "tp_eelsBtn",
       "title": "Eels and the Sargasso Sea — a journey across the Atlantic nobody has watched"
      },
      {
       "label": "Why Salmon Die, and What Their Bodies Feed",
       "id": "tp_salmonBtn",
       "title": "Why Salmon Die, and What Their Bodies Feed — the death after spawning, and the forests it feeds"
      },
      {
       "label": "Cicadas and Prime Numbers",
       "id": "tp_cicadasBtn",
       "title": "Cicadas and Prime Numbers — thirteen and seventeen years underground"
      },
      {
       "label": "Mast Years",
       "id": "tp_mastyearsBtn",
       "title": "Mast Years — how a whole forest fruits at once"
      },
      {
       "label": "Carnivorous Plants",
       "id": "tp_carnivplantsBtn",
       "title": "Carnivorous Plants — pitcher plants, sundews and the bogs of Ontario"
      },
      {
       "label": "Island Giants and Island Dwarfs",
       "id": "tp_islandruleBtn",
       "title": "Island Giants and Island Dwarfs — why size changes on islands"
      },
      {
       "label": "Hagfish and the Oldest Survivors of the Sea",
       "id": "tp_hagfishBtn",
       "title": "Hagfish and the Oldest Survivors of the Sea — slime, knots and three hundred million years"
      },
      {
       "label": "Lazarus Species",
       "id": "tp_lazarusBtn",
       "title": "Lazarus Species — animals declared extinct that came back"
      },
      {
       "label": "Why There Are No Green Mammals",
       "id": "tp_nogreenmammalsBtn",
       "title": "Why There Are No Green Mammals — fur, night and what a deer sees"
      },
      {
       "label": "Whale Falls",
       "id": "tp_whalefallBtn",
       "title": "Whale Falls — a carcass that feeds the deep for decades"
      },
      {
       "label": "Horseshoe Crabs and Their Blue Blood",
       "id": "tp_horseshoecrabsBtn",
       "title": "Horseshoe Crabs and Their Blue Blood — blue blood older than the dinosaurs"
      },
      {
       "label": "The Monarch Migration",
       "id": "tp_monarchsBtn",
       "title": "The Monarch Migration — a sun compass, a clock and the mountains of Mexico"
      },
      {
       "label": "Hummingbirds",
       "id": "tp_hummingbirdsBtn",
       "title": "Hummingbirds — hovering, torpor and colours we cannot see"
      },
      {
       "label": "Axolotls",
       "id": "tp_axolotlsBtn",
       "title": "Axolotls — the salamander that regrows its legs"
      },
      {
       "label": "Naked Mole-Rats",
       "id": "tp_moleratsBtn",
       "title": "Naked Mole-Rats — a queen, no pain from acid, and slow ageing"
      },
      {
       "label": "Animals That Live for Centuries",
       "id": "tp_oldanimalsBtn",
       "title": "Animals That Live for Centuries — sharks, whales and a clam centuries old"
      },
      {
       "label": "Venom",
       "id": "tp_venomBtn",
       "title": "Venom — how bites and stings became medicines"
      },
      {
       "label": "Owls",
       "id": "tp_owlsBtn",
       "title": "Owls — hunting by sound in total darkness"
      },
      {
       "label": "Bats",
       "id": "tp_batsBtn",
       "title": "Bats — echoes, jammed sonar and shared blood"
      },
      {
       "label": "Beavers, the Engineers",
       "id": "tp_beaversBtn",
       "title": "Beavers, the Engineers — dams, ponds and green land in a wildfire"
      },
      {
       "label": "The Wolves of Yellowstone",
       "id": "tp_yellowstonewolvesBtn",
       "title": "The Wolves of Yellowstone — what changed when they came back, and the argument"
      },
      {
       "label": "Wild Bees",
       "id": "tp_wildbeesBtn",
       "title": "Wild Bees — the twenty thousand that are not honeybees"
      },
      {
       "label": "Trees in the Wind",
       "id": "tp_treeswindBtn",
       "title": "Trees in the Wind — how a tree bends without breaking"
      },
      {
       "label": "Seeds That Travel",
       "id": "tp_seedstravelBtn",
       "title": "Seeds That Travel — parachutes, hooks, guts, oceans and time"
      },
      {
       "label": "Sloths and the Slow Life",
       "id": "tp_slothsBtn",
       "title": "Sloths and the Slow Life — green fur, a weekly descent and giant ancestors"
      },
      {
       "label": "Cephalopod Colour",
       "id": "tp_cephcolourBtn",
       "title": "Cephalopod Colour — skin like a screen, in animals that see no colour",
       "also": [
        "color"
       ]
      },
      {
       "label": "Coral Spawning",
       "id": "tp_coralspawnBtn",
       "title": "Coral Spawning — a whole reef spawning on one night"
      }
     ]
    },
    {
     "g": "ws",
     "label": "Wild &amp; Survival",
     "collapsed": true,
     "items": [
      {
       "label": "Ontario Edible Plants",
       "id": "edibleplantsBtn",
       "title": "Ontario Edible Plants — a forager's field reference with illustrations, nutrition &amp; cautions"
      },
      {
       "label": "Living Off the Land",
       "id": "offlandBtn",
       "title": "Living Off the Land — what it really takes to feed yourself from the wild, why fat is so hard to come by, storing food through the seasons, and what Ontario law allows"
      },
      {
       "label": "Adventure Racing",
       "id": "tp_adventureraceBtn",
       "title": "Adventure Racing — non-stop, multi-discipline, self-navigated team racing"
      },
      {
       "label": "Orienteering",
       "id": "tp_orienteeringBtn",
       "title": "Orienteering — navigating unknown terrain with map and compass"
      },
      {
       "label": "Wilderness Racing",
       "id": "tp_wildernessraceBtn",
       "title": "Wilderness Racing — ultras, rogaines, and long self-supported races"
      },
      {
       "label": "Eco-Challenge &amp; Expeditions",
       "id": "tp_ecochallengeBtn",
       "title": "Eco-Challenge &amp; Expedition Races — the world's toughest multi-day races"
      },
      {
       "label": "Wilderness Survival",
       "id": "tp_wildsurvivalBtn",
       "title": "Wilderness Survival — the knowledge and mindset that keep you alive outdoors"
      },
      {
       "label": "The Campfire",
       "id": "tp_campfireBtn",
       "title": "The Campfire — what fire did for our species and still does to a body, the myths and stories around it, the circle round a flame, the practical side of wood, smoke and Ontario's rules, and why a fire holds our gaze"
      },
      {
       "label": "Nature",
       "id": "tp_natureBtn",
       "title": "Nature — what time among trees and water really does for body and mind, what the forest bathing trials found, the myths about the wild, whose land the parks were, and the real downsides: ticks, cold and getting there"
      },
      {
       "label": "Preparedness &amp; Prepping",
       "id": "tp_preppingBtn",
       "title": "Preparedness &amp; Prepping — sensible all-hazards readiness"
      },
      {
       "label": "The Apocalypse Archive",
       "id": "tp_apocalypseBtn",
       "title": "The Apocalypse Archive — a clear-eyed catalogue of large-scale risks"
      }
     ]
    },
    {
     "g": "co",
     "label": "Canada Outdoors",
     "collapsed": true,
     "items": [
      {
       "label": "BC Outdoor Recreation",
       "id": "tp_bcoutdoorsBtn",
       "title": "BC Outdoor Recreation — mountains, rainforest, coast, skiing, surfing, biking"
      },
      {
       "label": "Alberta Outdoor Recreation",
       "id": "tp_aboutdoorsBtn",
       "title": "Alberta Outdoor Recreation — the Rockies, foothills, prairie and badlands"
      },
      {
       "label": "Saskatchewan",
       "id": "tp_skoutdoorsBtn",
       "title": "Saskatchewan — prairie and boreal forest, Grasslands, the Churchill River, the Boreal Trail and the Athabasca dunes"
      },
      {
       "label": "Manitoba",
       "id": "tp_mboutdoorsBtn",
       "title": "Manitoba — Churchill's bears and belugas, Lake Winnipeg, the Whiteshell, the Mantario and the Hudson Bay rivers"
      },
      {
       "label": "Ontario",
       "id": "tp_onoutdoorsBtn",
       "title": "Ontario — the whole province, from four Great Lakes and the Shield's canoe country to the Bruce Trail, Crown land, the far north-west and the James Bay coast"
      },
      {
       "label": "Georgian Bay &amp; Muskoka",
       "id": "tp_gbaymuskokaBtn",
       "title": "Georgian Bay &amp; Muskoka — Parry Sound, the 30,000 Islands, the Muskoka Lakes and cottage country"
      },
      {
       "label": "The Trent-Severn Waterway",
       "id": "tp_trentsevernBtn",
       "title": "The Trent-Severn Waterway — the locks, lift locks and lakes from the Bay of Quinte to Georgian Bay"
      },
      {
       "label": "The Huron Shore: Goderich to Grand Bend",
       "id": "tp_huronshoreBtn",
       "title": "The Huron Shore: Goderich to Grand Bend — clay bluffs, beaches and sunsets from Goderich's octagon to the Pinery"
      },
      {
       "label": "Collingwood and the Blue Mountains",
       "id": "tp_bluemountainsBtn",
       "title": "Collingwood and the Blue Mountains — the shipbuilding port, the ski hills, the orchards and the Beaver Valley"
      },
      {
       "label": "The Ottawa Valley, the Lanark Highlands and the Madawaska",
       "id": "tp_ottawavalleyBtn",
       "title": "The Ottawa Valley, the Lanark Highlands and the Madawaska — square timber, the Madawaska, whitewater and the maple hills of Lanark"
      },
      {
       "label": "Quebec",
       "id": "tp_qcoutdoorsBtn",
       "title": "Quebec — the St. Lawrence and its whales, the Gaspé, the Sépaq parks, the salmon rivers and the snowmobile winter"
      },
      {
       "label": "New Brunswick",
       "id": "tp_nboutdoorsBtn",
       "title": "New Brunswick — the Fundy tides, the Fundy Footpath, Mount Carleton, the Miramichi and the warm Northumberland shore"
      },
      {
       "label": "Nova Scotia",
       "id": "tp_nsoutdoorsBtn",
       "title": "Nova Scotia — Cabot Trail, Bay of Fundy tides, beaches and coast"
      },
      {
       "label": "Prince Edward Island",
       "id": "tp_peioutdoorsBtn",
       "title": "PEI — red cliffs, warm beaches, the Confederation Trail"
      },
      {
       "label": "Newfoundland &amp; Labrador",
       "id": "tp_nloutdoorsBtn",
       "title": "Newfoundland &amp; Labrador — icebergs, whales, Gros Morne, wild coast"
      },
      {
       "label": "Yukon",
       "id": "tp_ykoutdoorsBtn",
       "title": "Yukon — Kluane and Mount Logan, the Yukon River to Dawson, the Dempster and Tombstone, the Chilkoot, the aurora winter and eleven self-governing First Nations"
      },
      {
       "label": "Northwest Territories",
       "id": "tp_ntoutdoorsBtn",
       "title": "Northwest Territories — Nahanni and Virginia Falls, Great Slave and Great Bear, Wood Buffalo, Yellowknife's aurora, the ice roads and the road to the Arctic Ocean",
       "also": [
        "NWT"
       ]
      },
      {
       "label": "Nunavut",
       "id": "tp_nuoutdoorsBtn",
       "title": "Nunavut — Auyuittuq and Thor, the floe edge, Quttinirpaaq, the Northwest Passage, the Arctic char and twenty-five Inuit communities whose land it is by agreement"
      }
     ]
    },
    {
     "g": "pp",
     "label": "Parks &amp; Places",
     "collapsed": true,
     "items": [
      {
       "label": "Canada's National Parks",
       "id": "tp_natparksBtn",
       "title": "Canada's National Parks — the whole system, sea to sea to sea"
      },
      {
       "label": "Ontario Provincial Parks",
       "id": "tp_onparksBtn",
       "title": "Ontario Provincial Parks — Algonquin, the Shield, the Great Lakes"
      },
      {
       "label": "Haida Gwaii",
       "id": "tp_haidagwaiiBtn",
       "title": "Haida Gwaii — ancient rainforest, Haida culture, wild Pacific"
      },
      {
       "label": "Notable Parks of the World",
       "id": "tp_notableparksBtn",
       "title": "Notable Parks of the World — the world's best-known protected places"
      },
      {
       "label": "America's National Parks, Park by Park",
       "id": "tp_usparksBtn",
       "title": "America's National Parks, Park by Park — from Kobuk Valley's dunes to the Dry Tortugas"
      },
      {
       "label": "The World Heritage Sites",
       "id": "tp_worldheritageBtn",
       "title": "The World Heritage Sites — from the Nubian temples to the danger list"
      },
      {
       "label": "Wild Places Like Haida Gwaii",
       "id": "tp_wildplacesBtn",
       "title": "Wild Places Like Haida Gwaii — remote islands, ancient rainforests, wild edges"
      },
      {
       "label": "Islands",
       "id": "tp_islandsBtn",
       "title": "Islands — from Surtsey's new rock to the atolls of Tuvalu"
      },
      {
       "label": "Mountains",
       "id": "tp_mountainsBtn",
       "title": "Mountains — from the Munros to the fourteen highest and the ice now leaving"
      },
      {
       "label": "Deserts",
       "id": "tp_desertsBtn",
       "title": "Deserts — from the Empty Quarter to Canada's pocket desert"
      },
      {
       "label": "The Bedouin and Desert Reading",
       "id": "tp_bedouinBtn",
       "title": "The Bedouin and Desert Reading — tracks, stars, wells and the anwa"
      },
      {
       "label": "Rainforests",
       "id": "tp_rainforestsBtn",
       "title": "Rainforests — from the canopy to the first cacao"
      },
      {
       "label": "Ancient Forests",
       "id": "tp_ancientforestsBtn",
       "title": "Ancient Forests — from the churchyard yews to the kauri"
      },
      {
       "label": "Wild Coasts",
       "id": "tp_wildcoastsBtn",
       "title": "Wild Coasts — from the Jurassic Coast to Nazaré's giant waves"
      },
      {
       "label": "Dark Sky Places",
       "id": "tp_darkskyBtn",
       "title": "Dark Sky Places — from Flagstaff's first law to a dark nation"
      },
      {
       "label": "Waterfalls",
       "id": "tp_waterfallsBtn",
       "title": "Waterfalls — from Kerepakupai Merú to Ontario's own falls"
      },
      {
       "label": "The Great Walks of the World",
       "id": "tp_greatwalksBtn",
       "title": "The Great Walks of the World — pilgrim roads, long trails and hut-to-hut routes"
      },
      {
       "label": "The Cities of a European Rail Journey",
       "id": "tp_eurorailBtn",
       "title": "The Cities of a European Rail Journey — from Amsterdam and Paris over the Alps to Venice and the ferry to Greece"
      }
     ]
    },
    {
     "g": "ca",
     "label": "Cosmos",
     "collapsed": true,
     "items": [
      {
       "label": "Astronomy",
       "id": "astronomyBtn",
       "title": "Astronomy — what is actually up there, and how anyone knows"
      },
      {
       "label": "The Constellations",
       "id": "constellationsBtn",
       "title": "The constellations through time — every sky humans have drawn from the same stars"
      },
      {
       "label": "The Pleiades",
       "id": "tp_pleiadesBtn",
       "title": "The Pleiades — the star cluster as astronomers know it, and everything people have said about it, from old stories to reported sightings to what is actually documented"
      },
      {
       "label": "The Cosmic Spore",
       "id": "tp_cosmicsporeBtn",
       "title": "The Cosmic Spore — the serious versions of the idea that life spreads through space, what has been found and tested, Hoyle and Wickramasinghe, and the thought that life travels between worlds rather than starting up on each one"
      },
      {
       "label": "The Echoes of Geodesy",
       "id": "geodesyBtn",
       "title": "The Echoes of Geodesy — the idea that a lost age measured the Earth with a 366-degree circle and the Megalithic Yard, and a careful test of how close it really comes to the size of the Earth"
      },
      {
       "label": "The Night Sky Through the Year",
       "id": "tp_nightskyBtn",
       "title": "The Night Sky Through the Year — what changes overhead from month to month, and why"
      },
      {
       "label": "Meteor Showers",
       "id": "tp_meteorsBtn",
       "title": "Meteor Showers — what a shooting star is and where the showers come from"
      },
      {
       "label": "Eclipses",
       "id": "tp_eclipsesBtn",
       "title": "Eclipses — what happens when one world's shadow falls on another"
      },
      {
       "label": "The Aurora",
       "id": "tp_auroraBtn",
       "title": "The Aurora — what the northern and southern lights are"
      },
      {
       "label": "Telescopes, from the Backyard Up",
       "id": "tp_telescopesBtn",
       "title": "Telescopes, from the Backyard Up — from the spyglass to the backyard mirror"
      },
      {
       "label": "Astrophotography",
       "id": "tp_astrophotoBtn",
       "title": "Astrophotography — pictures of the sky, from the first plates to the phone"
      },
      {
       "label": "Calendars and the Sky",
       "id": "tp_skycalendarsBtn",
       "title": "Calendars and the Sky — how the Moon and the Sun still set the dates"
      },
      {
       "label": "Star Names and Sky Lore",
       "id": "tp_starloreBtn",
       "title": "Star Names and Sky Lore — the names people have given the sky, and the lore behind them"
      },
      {
       "label": "The Sun: Our Star",
       "id": "tp_thesunBtn",
       "title": "The Sun: Our Star — the nearest star as a place, from its core to its wind"
      },
      {
       "label": "The Planets, One by One",
       "id": "tp_planetsBtn",
       "title": "The Planets, One by One — each of the eight in turn, and the dwarf planets after them"
      },
      {
       "label": "The Moon",
       "id": "tp_themoonBtn",
       "title": "The Moon — where it came from, how it moves the tides, and Apollo"
      },
      {
       "label": "Mars",
       "id": "tp_marsBtn",
       "title": "Mars — the red planet, from its lost rivers to the landings"
      },
      {
       "label": "The Fate of the Universe",
       "id": "tp_cosmicfateBtn",
       "title": "The Fate of the Universe — how the far future is worked out"
      },
      {
       "label": "Amateur Astronomers - The Backyard Observers Who Found Comets and Supernovae",
       "id": "tp_amateurastroBtn",
       "title": "Amateur Astronomers - The Backyard Observers Who Found Comets and Supernovae — a church organist who found a planet, a Kansas farm boy who found Pluto, a Montreal-born writer whose comet struck Jupiter, a minister who memorised a thousand galaxies, a ten-year-old girl in Fredericton, and the backyard observers who still make discoveries the great observatories miss"
      },
      {
       "label": "What Came Before the Big Bang, and Whether the Question Makes Sense",
       "id": "tp_beforebangBtn",
       "title": "What Came Before the Big Bang, and Whether the Question Makes Sense — whether anything came before the Big Bang, and whether the question even makes sense"
      },
      {
       "label": "Black Holes and the Edge",
       "id": "tp_blackholesBtn",
       "title": "Black Holes and the Edge — places where gravity wins completely, how people came to believe in them, how they were finally seen, and what happens at the edge"
      },
      {
       "label": "The Cosmic Microwave Background",
       "id": "tp_cmbBtn",
       "title": "The Cosmic Microwave Background — the oldest light in the universe, found by accident in a horn antenna in New Jersey, and the baby picture of everything it turned out to be"
      },
      {
       "label": "Dark Matter and Dark Energy",
       "id": "tp_darkuniverseBtn",
       "title": "Dark Matter and Dark Energy — most of the universe is invisible"
      },
      {
       "label": "The Fine-Tuning Question: Why the Constants Allow Life",
       "id": "tp_finetuneBtn",
       "title": "The Fine-Tuning Question: Why the Constants Allow Life — why the constants of nature seem set for life, and the answers that have been offered"
      },
      {
       "label": "The First Second",
       "id": "tp_firstsecondBtn",
       "title": "The First Second — everything that exists took its basic shape in less time than a blink. The universe's first second, step by step"
      },
      {
       "label": "How the First Stars Lit the Dark",
       "id": "tp_firststarsBtn",
       "title": "How the First Stars Lit the Dark — for a hundred million years after the afterglow faded, nothing in the universe shone. How the darkness ended"
      },
      {
       "label": "Fast Radio Bursts",
       "id": "tp_frbBtn",
       "title": "Fast Radio Bursts — flashes of radio light a few thousandths of a second long, coming from far across the universe, and the Canadian telescope that now catches several every day"
      },
      {
       "label": "Gravitational Waves: The Universe Heard",
       "id": "tp_gravwavesBtn",
       "title": "Gravitational Waves: The Universe Heard — the first time the universe was heard rather than seen. The chirp of 14 September 2015, ripples smaller than a proton, Einstein's doubtful prediction and the refereed paper he withdrew, Feynman's sticky bead, Weber's ringing bars, the Hulse-Taylor pulsar, Weiss's report and four-kilometre arms, fighting logging trucks and quantum noise, Pretorius's simulated mergers, the 2017 Nobel and the founder who died months before, neutron stars colliding and gold being made, black holes in the forbidden gap, Virgo, KAGRA and LIGO-India, the hum found by pulsar timing, LISA, the BICEP2 dust, no hair and Hawking's area theorem, and squeezed light"
      },
      {
       "label": "The Great Attractor and the Shape of the Universe",
       "id": "tp_greatattractorBtn",
       "title": "The Great Attractor and the Shape of the Universe — our galaxy is falling at six hundred kilometres a second toward something hidden behind the Milky Way, and the map of that fall has revealed the vast web the universe is built on"
      },
      {
       "label": "Interstellar Visitors",
       "id": "tp_interstellarBtn",
       "title": "Interstellar Visitors — the three objects known to have come from other stars, what they turned out to be, and the long wait for the next one"
      },
      {
       "label": "How the Moon Was Made",
       "id": "tp_moonmadeBtn",
       "title": "How the Moon Was Made — earth's Moon is oversized, dry and short of iron, and its rocks are chemical twins of Earth's. How it came to be"
      },
      {
       "label": "Multiverses: The Ideas and the Objections",
       "id": "tp_multiverseBtn",
       "title": "Multiverses: The Ideas and the Objections — the main ideas of many universes, and the objections to each"
      },
      {
       "label": "Neutrinos Passing Through Everything",
       "id": "tp_neutrinosBtn",
       "title": "Neutrinos Passing Through Everything — the ghost particles that stream through everything, and how people learned to catch a few of them"
      },
      {
       "label": "Neutron Stars",
       "id": "tp_neutronstarsBtn",
       "title": "Neutron Stars — the crushed cores of dead stars, a city wide and heavier than the Sun, where a teaspoon of matter would weigh as much as a mountain"
      },
      {
       "label": "Auroras on Other Worlds",
       "id": "tp_otheraurorasBtn",
       "title": "Auroras on Other Worlds — northern lights on Jupiter, Saturn, Uranus, Neptune and Mars, on moons and comets and failed stars, and what each one reveals about the world it glows over"
      },
      {
       "label": "How Planets Form from Dust",
       "id": "tp_planetformBtn",
       "title": "How Planets Form from Dust — every planet, moon and grain of sand in the solar system came from a thin disc of dust and gas left over when the Sun formed. How dust becomes worlds"
      },
      {
       "label": "The Stardust in a Body",
       "id": "tp_stardustBtn",
       "title": "The Stardust in a Body — every atom in a person has its own history, and the histories differ. Where each part of a body was made"
      },
      {
       "label": "Supernovae and the Elements They Forge",
       "id": "tp_supernovaeBtn",
       "title": "Supernovae and the Elements They Forge — stars that explode bright enough to outshine their galaxies, the guest stars recorded through history, and the oxygen, silicon and iron they scatter for new worlds"
      },
      {
       "label": "Terraforming and Seeding Life on Other Worlds",
       "id": "tp_terraformBtn",
       "title": "Terraforming and Seeding Life on Other Worlds — a word coined in a magazine in 1942 and a scientific paper by a young Carl Sagan in 1961. What habitable means, why Mars is the candidate and what it lacks, the carbon dioxide that is not there, worldhouses, lava tubes and Biosphere 2, the two billion years Earth's own microbes took, lichens and cyanobacteria tested in Martian conditions, Crick and Orgel's directed panspermia, planetary protection and the tardigrades on the Moon, the ethics of remaking a lifeless world, the furnace of Venus and cities in its clouds, the Moon and the ocean moons, O'Neill cylinders, Robinson's Greens and Reds, climate engineering at home, the sheer scale, MOXIE's few grams of oxygen, Starshot and the exoplanets, and the question a seed would ask"
      },
      {
       "label": "Tunguska: The Day the Sky Exploded",
       "id": "tp_tunguskaBtn",
       "title": "Tunguska: The Day the Sky Exploded — a morning in 1908 when something exploded over the Siberian forest, flattening eighty million trees without leaving a crater, and the century of searching, theorising and planetary defence that followed"
      },
      {
       "label": "The Simulation Argument, Set Out and Criticised",
       "id": "tp_simulationBtn",
       "title": "The Simulation Argument, Set Out and Criticised — the argument that we might live in a simulation, set out and criticised"
      },
      {
       "label": "Women Who Computed the Heavens",
       "id": "tp_heavenscomputersBtn",
       "title": "Women Who Computed the Heavens — a sister who swept the sky for comets, a Scottish maid who classified ten thousand stars, the women at Harvard who found the yardstick of the universe and what the stars are made of, a Toronto astronomer who wrote about the sky for thirty years, and the computers who sent astronauts to space"
      },
      {
       "label": "Ancient Astronomers: Stonehenge, the Maya and the Antikythera Mechanism",
       "id": "tp_ancientastroBtn",
       "title": "Ancient Astronomers: Stonehenge, the Maya and the Antikythera Mechanism — a tomb in Ireland that fills with light at the winter solstice, stones aligned with the midsummer sunrise, Babylonian scribes who predicted eclipses, Maya tables of Venus, and a box of bronze gears from a Greek shipwreck that modelled the heavens"
      },
      {
       "label": "The Antikythera Mechanism",
       "id": "tp_antikytheratabBtn",
       "title": "The Antikythera Mechanism — a computer from an ancient shipwreck"
      },
      {
       "label": "Rogue Planets",
       "id": "tp_rogueplanetsBtn",
       "title": "Rogue Planets — worlds without a sun"
      },
      {
       "label": "The Moon Drifting Away",
       "id": "tp_moondriftBtn",
       "title": "The Moon Drifting Away — four centimetres a year and longer days"
      },
      {
       "label": "Why the Night Sky Is Dark",
       "id": "tp_olbersBtn",
       "title": "Why the Night Sky Is Dark — the dark between the stars and the Big Bang"
      },
      {
       "label": "Space Junk and the Kessler Cascade",
       "id": "tp_spacejunkBtn",
       "title": "Space Junk and the Kessler Cascade — debris, missile tests and the Kessler cascade"
      },
      {
       "label": "Comets",
       "id": "tp_cometsBtn",
       "title": "Comets — Halley, Rosetta and the water question"
      },
      {
       "label": "The First Worlds Around Other Stars",
       "id": "tp_exoplanetsBtn",
       "title": "The First Worlds Around Other Stars — from Gamma Cephei to six thousand worlds"
      },
      {
       "label": "Pulsars: Lighthouses and Clocks",
       "id": "tp_pulsarsBtn",
       "title": "Pulsars: Lighthouses and Clocks — Jocelyn Bell's lighthouses and the galaxy as a detector"
      },
      {
       "label": "Betelgeuse and the Stars About to Explode",
       "id": "tp_betelgeuseBtn",
       "title": "Betelgeuse and the Stars About to Explode — the Great Dimming and the coming supernova"
      },
      {
       "label": "The Oort Cloud and the Edge of the Solar System",
       "id": "tp_oortcloudBtn",
       "title": "The Oort Cloud and the Edge of the Solar System — the unseen shell at the edge of the Sun's realm"
      },
      {
       "label": "Saturn's Rings: Young or Old?",
       "id": "tp_saturnringsBtn",
       "title": "Saturn's Rings: Young or Old? — Cassini's plunge and the argument over their age"
      },
      {
       "label": "Europa, Enceladus and the Oceans Under Ice",
       "id": "tp_iceoceansBtn",
       "title": "Europa, Enceladus and the Oceans Under Ice — hidden seas with vents, hydrogen and phosphorus"
      },
      {
       "label": "Titan: Rain, Rivers and Seas of Methane",
       "id": "tp_titanBtn",
       "title": "Titan: Rain, Rivers and Seas of Methane — methane rain, seas and a flying drone"
      },
      {
       "label": "Planet Nine: The Planet That May Not Exist",
       "id": "tp_planetnineBtn",
       "title": "Planet Nine: The Planet That May Not Exist — lined-up orbits, and the doubters"
      },
      {
       "label": "Webb and the Earliest Galaxies",
       "id": "tp_webbgalaxiesBtn",
       "title": "Webb and the Earliest Galaxies — galaxies too early and too bright, and little red dots"
      },
      {
       "label": "Magnetars: The Strongest Magnets in the Universe",
       "id": "tp_magnetarsBtn",
       "title": "Magnetars: The Strongest Magnets in the Universe — starquakes, the 2004 flare and fast radio bursts"
      }
     ]
    },
    {
     "g": "al",
     "label": "Aliens &amp; the Unexplained",
     "collapsed": true,
     "items": [
      {
       "label": "Aliens",
       "id": "tp_aliensBtn",
       "title": "Aliens — the science of life beyond Earth, and the lore of UFOs"
      },
      {
       "label": "Grey Aliens",
       "id": "tp_greysBtn",
       "title": "Grey Aliens — the iconic big-eyed Greys of UFO and abduction lore",
       "also": [
        "gray"
       ]
      },
      {
       "label": "Reptilian Aliens",
       "id": "tp_reptiliansBtn",
       "title": "Reptilian Aliens — the Lizard people of UFO and conspiracy lore"
      },
      {
       "label": "Tall White Aliens",
       "id": "tp_tallwhitesBtn",
       "title": "Tall White Aliens — the 'Nordics' and Tall Whites of contactee lore"
      },
      {
       "label": "Pleiadeans",
       "id": "tp_pleiadeansBtn",
       "title": "Pleiadeans — benevolent star-beings of New Age and contactee lore"
      },
      {
       "label": "Other Alien Types",
       "id": "tp_alientypesBtn",
       "title": "Other Alien Types — Mantids, Insectoids, Hybrids, and the star nations"
      },
      {
       "label": "Alien Theories",
       "id": "tp_alientheoriesBtn",
       "title": "Alien Theories — from serious science to fringe speculation"
      },
      {
       "label": "The Alien Conversation",
       "id": "tp_alienconvBtn",
       "title": "The Alien Conversation — a language model pressed for straight answers on whether aliens are out there, what they would be like, what is behind the sightings, what the ancient sites and floods remember, and whether the gods were earlier humans"
      },
      {
       "label": "Are We Alone: the Numbers",
       "id": "tp_alienoddsBtn",
       "title": "Are We Alone: the Numbers — the Drake equation term by term, Fermi's question, the Great Filter and the hard steps, Rare Earth, panspermia, sixty-five years of listening, the Wow! signal, the search for waste heat, the visitors from other stars, the closest calls with life, and the odds side by side"
      },
      {
       "label": "The Modern Sightings: the Record",
       "id": "tp_uforecordBtn",
       "title": "The Modern Sightings: the Record — from the airships of 1896 to the files of 2026: Arnold and Roswell, Blue Book and Condon, France, Britain, the Soviet Network and Canada, the famous cases read plainly, the Navy videos, the Grusch hearing, and the cover-up that points the other way"
      },
      {
       "label": "Ancient Events, Read Plainly",
       "id": "tp_ancienteventsBtn",
       "title": "Ancient Events, Read Plainly — Göbekli Tepe, the pyramids and Merer's logbook, the Sphinx, Baalbek, the Younger Dryas, the drowned coasts remembered, sky gods and the ancient-DNA migrations, Sitchin, Ezekiel, the Dogon, Nazca, Antikythera, Atlantis and the drowned cities, and the ancient-astronaut business"
      },
      {
       "label": "Ice Age Peoples and the Drowned Coasts",
       "id": "tp_lostchapterBtn",
       "title": "Ice Age Peoples and the Drowned Coasts — why a lost civilisation is ruled out, what ice-age people had, the drowned sites already found, where to look next, the first Americans, the other humans and what they gave us, and the Grey as a future human"
      },
      {
       "label": "Minds, Machines and the Watcher",
       "id": "tp_alienmindsBtn",
       "title": "Minds, Machines and the Watcher — machines not creatures, the age gap, why they might be silent, the long shots, the encounter story older than the saucer, visions and religion, the orbs and the quiet small machine, mind and matter, and eight predictions to 2050"
      },
      {
       "label": "UAP: What Governments Have Said",
       "id": "tp_uapgovBtn",
       "title": "UAP: What Governments Have Said — what governments have said about things in the sky they could not name"
      },
      {
       "label": "Area 51",
       "id": "tp_area51Btn",
       "title": "Area 51 — the most famous secret base on Earth"
      },
      {
       "label": "Crop Circles",
       "id": "tp_cropcirclesBtn",
       "title": "Crop Circles — patterns pressed into fields overnight, and who made them"
      },
      {
       "label": "Cryptids",
       "id": "tp_cryptidsBtn",
       "title": "Cryptids — animals said to exist that science has not found"
      },
      {
       "label": "Ghosts and Hauntings",
       "id": "tp_ghostsBtn",
       "title": "Ghosts and Hauntings — what people report when they meet the dead, and what was found"
      },
      {
       "label": "Remote Viewing",
       "id": "tp_remoteviewingBtn",
       "title": "Remote Viewing — the claim that a mind can see a place it cannot see"
      },
      {
       "label": "The Bermuda Triangle",
       "id": "tp_bermudaBtn",
       "title": "The Bermuda Triangle — the stretch of ocean a magazine named in 1964"
      },
      {
       "label": "Strange Lights in the Sky",
       "id": "tp_skylightsBtn",
       "title": "Strange Lights in the Sky — the lights that are not flying saucers and are still strange"
      },
      {
       "label": "Out-of-Place Artefacts",
       "id": "tp_oopartsBtn",
       "title": "Out-of-Place Artefacts — objects said to be too old or too clever for the story of the past"
      },
      {
       "label": "Lost Lands",
       "id": "tp_lostlandsBtn",
       "title": "Lost Lands — continents and islands said to have sunk or vanished"
      },
      {
       "label": "Modern Legends",
       "id": "tp_modernlegendsBtn",
       "title": "Modern Legends — the stories told as true that happened to a friend of a friend"
      },
      {
       "label": "The Dyatlov Pass Incident, Examined and Largely Solved",
       "id": "tp_dyatlovBtn",
       "title": "The Dyatlov Pass Incident, Examined and Largely Solved — the slashed tent and the small slab of snow"
      },
      {
       "label": "The Mary Celeste",
       "id": "tp_marycelesteBtn",
       "title": "The Mary Celeste — the empty ship from Nova Scotia"
      },
      {
       "label": "The Oak Island Money Pit",
       "id": "tp_oakislandBtn",
       "title": "The Oak Island Money Pit — two centuries of digging in Mahone Bay"
      },
      {
       "label": "The Roanoke Colony",
       "id": "tp_roanokeBtn",
       "title": "The Roanoke Colony — CROATOAN, the drought and Site X"
      },
      {
       "label": "Spontaneous Human Combustion, Examined",
       "id": "tp_shcombustionBtn",
       "title": "Spontaneous Human Combustion, Examined — the wick effect and the pig in a blanket"
      },
      {
       "label": "Mass Hysteria and the Dancing Plague of 1518",
       "id": "tp_dancingplagueBtn",
       "title": "Mass Hysteria and the Dancing Plague of 1518 — Strasbourg, 1518, and Saint Vitus"
      },
      {
       "label": "The Tanganyika Laughter Epidemic",
       "id": "tp_laughterepidemicBtn",
       "title": "The Tanganyika Laughter Epidemic — Kashasha, 1962, and contagious distress"
      },
      {
       "label": "The Kensington Runestone and Viking Claims in North America",
       "id": "tp_kensingtonBtn",
       "title": "The Kensington Runestone and Viking Claims in North America — a Minnesota rune stone and the real Norse site"
      },
      {
       "label": "The Ra Contact",
       "id": "raBtn",
       "title": "The Ra Contact — the Law of One, with the five Books of the Ra Material to read or download"
      },
      {
       "label": "The Ra Contact in Full",
       "id": "tp_racontactBtn",
       "title": "The Ra Contact in Full — the Ra sessions of 1981 to 1984 taken seriously, the three people who made them and what it cost them, what the material teaches on its own terms, what can be checked and what cannot, and where the Law of One meets the Self Lens"
      },
      {
       "label": "Mushrooms &amp; the Origin of the Great Aliens",
       "id": "tp_greataliensBtn",
       "title": "Mushrooms and the Origin of the Great Aliens — the stoned ape, the machine elves and the mushroom as a mind from elsewhere, looked at through the lore, through history and through the mind's own workings"
      },
      {
       "label": "The Hessdalen Lights and Earthquake Lights",
       "id": "tp_hessdalenBtn",
       "title": "The Hessdalen Lights and Earthquake Lights — glowing balls that drift through a Norwegian valley, lights that flicker over the ground before and during earthquakes, a phantom ship burning on the Bay of Chaleur, and the slow scientific work of telling what is real"
      },
      {
       "label": "The Days the World Almost Ended",
       "id": "tp_nearmissBtn",
       "title": "The Days the World Almost Ended — the near misses of the nuclear age"
      },
      {
       "label": "Signals from the Past",
       "id": "tp_pastsignalsBtn",
       "title": "Signals from the Past — the world kept records nobody wrote. Douglass's pines and the beam that dated the pueblos, bristlecones and bog oaks, fire scars and drought, Libby's carbon clock and its correction, the solar storm of 993 that dated the Norse at L'Anse aux Meadows to 1021, air bubbles in the ice from Camp Century to Dome C, Roman lead in Greenland, varves and pollen, Crawford Lake and the Anthropocene vote, cave calcite, a five-hundred-year-old clam, foraminifera and the pacemaker of the ice ages, magnetic stripes and Lawrence Morley's rejected paper, ancient genomes and two-million-year-old DNA in Greenland dirt, the orphan tsunami of 1700 and the oral histories that matched it, logbooks and Hudson's Bay journals, light that left long ago, the Harvard plates, the iridium layer and a natural reactor in Gabon, and reading carefully"
      },
      {
       "label": "Messages to the Far Future",
       "id": "tp_farfutureBtn",
       "title": "Messages to the Far Future — how to speak to readers ten thousand years away. The atomic priesthood and the ray cats, a landscape of thorns and a place of no honour, Onkalo in the Finnish granite and Canada's chosen site, the Crypt of Civilization sealed until 8113, the Pioneer plaque, the Voyager records and the Arecibo picture in 1,679 bits, Lincos and the limits of pictures, the Rosetta Stone, Linear B and the scripts still silent, baked clay and the digital dark age, the ten-thousand-year clock and an organ playing until 2640, a forest growing a book for 2114, the salt-mine archive, the seed vault's first withdrawal, the Anthropocene layer at Crawford Lake, Ozymandias, seven generations, the plaque on the Moon and the map on LAGEOS"
      },
      {
       "label": "What Future Archaeologists Will Find of Us",
       "id": "tp_futurearchaeologyBtn",
       "title": "What Future Archaeologists Will Find of Us — technofossils, chicken bones and Crawford Lake"
      },
      {
       "label": "Cities Under the Sea and in Space: What Has Been Tried",
       "id": "tp_underseacitiesBtn",
       "title": "Cities Under the Sea and in Space: What Has Been Tried — Sealab, Aquarius, Biosphere 2 and the stations"
      },
      {
       "label": "The Longest Experiments",
       "id": "tp_longexperimentsBtn",
       "title": "The Longest Experiments — the Oxford Electric Bell, Beal's buried seeds, Broadbalk wheat, Lenski's flasks, the pitch drops, a cohort born in one week of 1946, and an experiment set to end in 2514"
      }
     ]
    }
   ]
  },
  {
   "g": "ab",
   "label": "Kaja's Articles",
   "collapsed": true,
   "items": [
    {
     "label": "Blogs",
     "id": "blogsBtn",
     "title": "Personal, reflective posts in Kaja's voice"
    },
    {
     "label": "Articles",
     "id": "articlesBtn",
     "title": "A library of standalone framework articles"
    }
   ]
  },
  {
   "g": "ps",
   "label": "Education",
   "collapsed": true,
   "items": [
    {
     "label": "Education",
     "id": "privschoolBtn",
     "title": "Education — Kaja's own school, from the little years through college, the mathematics of the universe and the School for Life, taught in her voice at home"
    }
   ]
  },
  {
   "g": "listen",
   "label": "Make an MP3 and The Player",
   "collapsed": false,
   "bare": true,
   "items": [
    {
     "label": "Make an MP3",
     "id": "docmp3Btn",
     "title": "Make an MP3 — have Kaja read a PDF, a Word document or a text file aloud in one of her voices, and save it wherever you like"
    },
    {
     "label": "The Player",
     "id": "playerBtn",
     "title": "The Player — play music and video files from this computer: pick them or drop them in, and they play in a list"
    }
   ]
  }
 ]
};
