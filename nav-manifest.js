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
  "label": "The Lens"
 },
 "groups": [
  {
   "g": "top",
   "label": "Search everything",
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
  },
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
     "cls": "seedHdr"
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
     "collapsed": false
    },
    {
     "g": "mindsch",
     "label": "Mind School",
     "collapsed": false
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
       "title": "Light, Colour and Mood — how light sets the body clock and moves our mood, from dark northern winters and light boxes to screens and daylight indoors, and what colour really does"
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
       "title": "Ageing and Longevity: What Is Known and What Is Sold — why we age, what really predicts a long and healthy life, how body and mind change with the years, and what the anti-ageing industry is selling"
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
       "title": "Habits and Behaviour Change: The Evidence — how habits form, why good intentions so often fall short, what really works to change behaviour, and the nudges and habits that products are designed to create"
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
   "collapsed": false,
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
   "collapsed": false,
   "items": [
    {
     "label": "Your own record",
     "id": "kitBtn",
     "title": "Your own record — the rooms for keeping a life, empty until you fill them, behind a PIN you set yourself"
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
   "label": "Framework &amp; canon",
   "collapsed": false,
   "items": [
    {
     "label": "Life Coach",
     "id": "lifecoachBtn",
     "title": "Life Coach — the MindInertia method and the coach who created it",
     "cls": "lifecoachbtn"
    },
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
   "collapsed": false,
   "items": [
    {
     "label": "KNOW THYSELF",
     "id": "courseBtn",
     "title": "Know Thyself — the Self Lens taught as a full course, one unit at a time",
     "cls": "seedHdr"
    }
   ]
  },
  {
   "g": "com",
   "label": "Comedy",
   "collapsed": false,
   "items": [
    {
     "label": "The Comedy",
     "id": "tp_comedyBtn",
     "title": "The Comedy — stand-up material from openers and one-liners to full sets, roasts and crowd work, and the craft of building a joke and testing it"
    },
    {
     "label": "The Roast",
     "id": "tp_roastBtn",
     "title": "The Roast — the edgier stand-up, taking aim at modern life, work, money, love, the generations and pretty much the whole species"
    },
    {
     "label": "The Entitled",
     "id": "tp_entitledBtn",
     "title": "The Entitled — entitlement and showy virtue roasted without mercy, from the people who demand the manager and hunt for upgrades to the line-cutters, freeloaders and main characters"
    },
    {
     "label": "The Battle of the Sexes",
     "id": "tp_sexesBtn",
     "title": "The Battle of the Sexes — men and women roasted evenly, side by side, with both sides losing every round"
    },
    {
     "label": "The Void",
     "id": "tp_voidBtn",
     "title": "The Void — existential comedy, light and dark, about time, meaning, the size of the universe, death, being forgotten and the end of everything"
    },
    {
     "label": "The Existential Crisis",
     "id": "tp_crisisBtn",
     "title": "The Existential Crisis — dark comedy about meaning and identity: who you are, who you were going to be, and a universe that never sent the instructions"
    },
    {
     "label": "The Sketch",
     "id": "tp_sketchBtn",
     "title": "The Sketch — short scenes for two or three players on a bare stage, how a sketch is built, and original scenes set at work, at home, on a date and in the waiting room"
    },
    {
     "label": "Improv",
     "id": "tp_improvBtn",
     "title": "Improv — improvised comedy for a group just starting out, the rules and when to break them, warm-ups and games, and a first session and a first show"
    },
    {
     "label": "The Sitcom",
     "id": "tp_sitcomBtn",
     "title": "The Sitcom — an original half-hour comedy built from the ground up, from the premise and the characters to the pilot and a whole first season"
    },
    {
     "label": "Satire",
     "id": "tp_satireBtn",
     "title": "Satire — institutions and familiar types mocked in their own language, from the permit office and the company memo to the press release and the terms of service"
    },
    {
     "label": "Storytelling",
     "id": "tp_storytellingBtn",
     "title": "Storytelling — long, funny stories told on stage by made-up narrators, and how a good stage story is built"
    },
    {
     "label": "Clean",
     "id": "tp_cleanBtn",
     "title": "Clean — comedy for any room, from stand-up about everyday things to lines and whole speeches for the office party, the wedding toast and the family dinner"
    },
    {
     "label": "Puns and Wordplay",
     "id": "tp_wordplayBtn",
     "title": "Puns and Wordplay — original puns on all sorts of subjects, real groaners, tangled words and silly definitions, and shaggy-dog stories that take the long way round"
    },
    {
     "label": "The Absurd",
     "id": "tp_absurdBtn",
     "title": "The Absurd — impossible ideas told with a perfectly straight face, from surreal stand-up and anti-jokes to impossible animals and nonsense verse"
    },
    {
     "label": "Characters",
     "id": "tp_charactersBtn",
     "title": "Characters — a cast of recurring characters from one small lakeside town, each with a want, a voice and bits of their own, and the nights they all meet"
    },
    {
     "label": "Musical Comedy",
     "id": "tp_musicalcomedyBtn",
     "title": "Musical Comedy — original comic songs with full lyrics and the music described in words, from fast patter songs to love songs gone wrong"
    }
   ]
  },
  {
   "g": "act",
   "label": "Activate",
   "collapsed": false,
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
     "title": "The Memory Palace — set what you want to remember in the rooms of a place you know by heart, with Kaja offering a picture for each, then walk it"
    },
    {
     "label": "The Studio",
     "id": "studioBtn",
     "title": "The Studio — draw a picture with Kaja taking turns, or set a tune and hear her answer it"
    }
   ]
  },
  {
   "g": "r",
   "label": "Read &amp; explore",
   "collapsed": false,
   "items": [
    {
     "label": "Fictions",
     "id": "fictionBtn",
     "title": "Fictions — the novels &amp; tales of Haden"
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
     "label": "The Festival Calendar",
     "id": "festivalsBtn",
     "title": "The Festival Calendar — the year as a wheel: the turning points of the sky and the days that peoples and faiths keep, worked out for any year"
    },
    {
     "label": "The Cabinet of Wonders",
     "id": "wondersBtn",
     "title": "The Cabinet of Wonders — twelve drawers, different every day, each holding something strange and true and opening into the place it comes from"
    }
   ]
  },
  {
   "g": "l",
   "label": "Life library",
   "collapsed": false,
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
     "label": "Geography",
     "id": "geographyBtn",
     "title": "The geography archive — how place shapes the self"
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
     "label": "The Ra Contact",
     "id": "raBtn",
     "title": "The Ra Contact — the Law of One, with the five Books of the Ra Material to read or download"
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
   "collapsed": false,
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
     "title": "Hiking — trails near Waterloo, and up the escarpment to the Beaver Valley"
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
    },
    {
     "label": "Spy Screen",
     "id": "spyBtn",
     "title": "Spy Screen — spy shows &amp; movies, by Canadian streamer"
    }
   ]
  },
  {
   "g": "cx",
   "label": "Connection",
   "collapsed": false,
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
     "title": "Neighbours — getting to know the people around you, from the first knock and small favours to street gatherings, handling disagreements kindly, and what to do in an emergency"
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
   "collapsed": false,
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
   "label": "Knowledge library",
   "count": true,
   "collapsed": false,
   "items": [],
   "sub": [
    {
     "g": "sci",
     "label": "The Sciences",
     "collapsed": false,
     "items": [
      {
       "label": "Physics",
       "id": "tp_physicsBtn",
       "title": "Physics — the whole subject in one tour, from how things move to the Standard Model and the cosmos"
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
      }
     ]
    },
    {
     "g": "hw",
     "label": "How We Work",
     "collapsed": false,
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
     "collapsed": false,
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
       "label": "Alan Watts — the Man &amp; the Thought",
       "id": "tp_alanwattsBtn",
       "title": "Alan Watts — his life, books and ideas, where they came from, what his critics say, and how he is seen now"
      }
     ]
    },
    {
     "g": "dm",
     "label": "Doubt &amp; Method",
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
      }
     ]
    },
    {
     "g": "seen",
     "label": "Seen from the Whole",
     "collapsed": false,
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
     "collapsed": false,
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
      }
     ]
    },
    {
     "g": "hi",
     "label": "History",
     "collapsed": false,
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
       "label": "Ontario &amp; the Grand River",
       "id": "tp_ontariohistoryBtn",
       "title": "Ontario and the Grand River Country — the province's story and the Grand River valley, from the glaciers to the county's present"
      }
     ]
    },
    {
     "g": "fm",
     "label": "Faith &amp; Mysticism",
     "collapsed": false,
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
      }
     ]
    },
    {
     "g": "art",
     "label": "Arts &amp; Letters",
     "collapsed": false,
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
       "title": "Theatre and Dance — the live arts, from Athens to the powwow"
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
      }
     ]
    },
    {
     "g": "kn",
     "label": "Knowledge",
     "collapsed": false,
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
      }
     ]
    },
    {
     "g": "sl",
     "label": "Society, Law &amp; Money",
     "collapsed": false,
     "items": [
      {
       "label": "Economics",
       "id": "tp_economicsBtn",
       "title": "Economics: How Economies Work — how markets, money and growth work, what governments do, what economists argue about, and the popular myths"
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
       "label": "Coaching",
       "id": "tp_coachingBtn",
       "title": "Coaching — what coaching really is, where it came from, what credentials mean when nobody regulates it, the questions that do the real work, how coaches find clients, and what the evidence says"
      },
      {
       "label": "Public Speaking",
       "id": "tp_speakingBtn",
       "title": "Public Speaking — getting past the fear, shaping a talk and delivering it, persuading people fairly, and what the tradition and the research teach"
      }
     ]
    },
    {
     "g": "prac",
     "label": "Practical Skills",
     "collapsed": false,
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
     "collapsed": false,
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
     "collapsed": false,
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
      }
     ]
    },
    {
     "g": "ws",
     "label": "Wild &amp; Survival",
     "collapsed": false,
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
     "collapsed": false,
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
       "title": "Northwest Territories — Nahanni and Virginia Falls, Great Slave and Great Bear, Wood Buffalo, Yellowknife's aurora, the ice roads and the road to the Arctic Ocean"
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
     "collapsed": false,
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
     "collapsed": false,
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
      }
     ]
    },
    {
     "g": "al",
     "label": "Aliens &amp; the Unexplained",
     "collapsed": false,
     "items": [
      {
       "label": "Aliens",
       "id": "tp_aliensBtn",
       "title": "Aliens — the science of life beyond Earth, and the lore of UFOs"
      },
      {
       "label": "Grey Aliens",
       "id": "tp_greysBtn",
       "title": "Grey Aliens — the iconic big-eyed Greys of UFO and abduction lore"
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
       "label": "The Ra Contact in Full",
       "id": "tp_racontactBtn",
       "title": "The Ra Contact in Full — the Ra sessions of 1981 to 1984 taken seriously, the three people who made them and what it cost them, what the material teaches on its own terms, what can be checked and what cannot, and where the Law of One meets the Self Lens"
      },
      {
       "label": "Mushrooms &amp; the Origin of the Great Aliens",
       "id": "tp_greataliensBtn",
       "title": "Mushrooms and the Origin of the Great Aliens — the stoned ape, the machine elves and the mushroom as a mind from elsewhere, looked at through the lore, through history and through the mind's own workings"
      }
     ]
    }
   ]
  },
  {
   "g": "ab",
   "label": "Kaja's Articles &amp; Blogs",
   "collapsed": false,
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
  }
 ]
};
