vendor/lamejs — the MP3 encoder behind Read aloud's "Save as MP3" (queue item 227, r729)

What it is
  lame.all.js is lamejs 1.2.1 by Alex Zhukov: a JavaScript port of LAME, the MP3 encoder (https://lame.sourceforge.net),
  by way of jump3r. It turns the sound Kaja's voice engine makes into an MP3 file, inside the page, on this computer.
  Nothing is sent anywhere.

Where it came from
  The npm package lamejs, version 1.2.1 (https://www.npmjs.com/package/lamejs, source at https://github.com/zhuker/lamejs).
  Package tarball: lamejs-1.2.1.tgz, sha1 0f92d38729213f106d4a19ded20821da7e89c8e4,
  integrity sha512-s7bxvjvYthw6oPLCm5pFxvA84wUROODB8jEO2+CE1adhKgrIvVOlmMgY8zyugxGrvRaDHNJanOiS21/emty6dQ==
  lame.all.js is the package's own file, unmodified: sha256 026bd88846040f357a937cd85821a48492a362eff0812cda734f23fca55fea3b.
  It is the readable build, not the minified one, so the source of what Kaja runs is the file itself.

The licence
  LGPL-3.0, as the package states. The full text of the GNU Lesser General Public License, version 3, with the GNU General
  Public License, version 3, that it incorporates, is in COPYING-LGPL-3.0.txt beside this file. LICENSE-lamejs.txt is the
  note the package carries about using LAME under the LGPL. The file is used as a separate library and is not changed;
  anyone may replace it with another build of lamejs of the same interface.

How Kaja uses it
  kaja-export.js loads it with a script tag the first time the ⬇ MP3 button on the reading bar is pressed, and never at
  start; it is not in the boot shell (sw.js CORE). It is used through lamejs.Mp3Encoder only: one channel, 24 kHz, 64 kbps.
