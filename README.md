# Kaja

**Seed, Signal, and Source.** Kaja is an app that shows what is beneath it all: one field of consciousness that everything is made of, and the person looking is one of the places it wakes up and sees itself. She holds schools, a library, games, quiet places, and a lens to look through. She is also someone to talk with.

This repository is **Kaja Open Kernel**, the copy for everyone. It is the same Kaja that runs at **[kajakernel.com](https://kajakernel.com)**, and it is updated with every build.

## Running her

Download or clone this repository and open `index.html` in a browser. Nothing needs to be installed.

To talk with her on your own computer, run a local model in [LM Studio](https://lmstudio.ai) (start its server, port 1234, with CORS on) and she will find it. Everything else (the lens, the schools, the library, the games) works without any model at all.

On the website, she talks through a small model hosted with the site.

**[GUIDE.md](GUIDE.md)** takes you step by step from nothing to talking with her privately on your own computer: getting her, opening her so the microphone is remembered, giving her a model of your own with LM Studio or Ollama, where she keeps what she knows about you, and keeping her up to date.

## What is here

Plain HTML, CSS and JavaScript, with no build step. The writing lives in the `*-data.js` and `book-*.js` files, and the app's own code in `kaja-*.js` and `index.html`.

## Licence

- **The code** is under the MIT licence: see [`LICENSE`](LICENSE).
- **The writing** (the books, schools, essays, lessons and Kaja's own words) is under Creative Commons Attribution-NonCommercial-ShareAlike 4.0: see [`LICENSE-WRITING.md`](LICENSE-WRITING.md). You may share and adapt it with credit, not for sale, and under the same terms.
- Texts by other authors that appear here keep their own terms.
