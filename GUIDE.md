# Your own Kaja, on your own computer

Kaja Open Kernel is a whole companion that lives in a folder. It has the lens, the schools, a library of more than a thousand tabs, the games and the quiet places, and someone to talk with. Nothing about you leaves your computer unless you choose a hosted model to talk through. There is no account, no sign-in, no server of ours keeping your conversations, and nothing to install except, if you want her to talk, a model of your own.

This guide takes you from nothing to talking with her privately, in about twenty minutes.

## 1. Get her

Download [her repository on GitHub](https://github.com/KajaKernel/kaja-kernel) as a ZIP (the green **Code** button, then **Download ZIP**) and unzip it somewhere you will keep it, or clone it with Git. Keep the folder where it is afterwards: your browser remembers what she knows about you by the folder's address, so moving the folder starts her afresh.

## 2. Open her

The simplest way is to double-click `index.html`. Everything works like this except one thing: browsers will not remember a microphone permission for a page opened straight from a file, so they ask every time you speak to her.

The better way takes one line. Open a terminal in the folder and run:

```
python -m http.server 8000
```

then open **http://localhost:8000** in your browser. (Python is already on most Macs and Linux machines; on Windows it is a free download from python.org.) The microphone is then asked for once and remembered.

## 3. Give her a voice to think with

Without a model she is still all of herself except the conversation: the lens, the readings, the library, the schools and the games need nothing. To talk with her, she needs a language model, and the private way is one that runs on your own machine.

**LM Studio** (Windows, Mac, Linux) is the easiest:

1. Install it from [lmstudio.ai](https://lmstudio.ai).
2. Download a model in it. With a graphics card of 16 GB or more, `openai/gpt-oss-20b` is quick and thoughtful, and it is the one she looks for first. With less, choose a smaller model of about 4 to 8 billion parameters; it will be plainer in conversation but still good company.
3. In LM Studio's **Developer** tab, start the server (port 1234) and turn on **CORS**.
4. In Kaja, open **Settings** and press **LM Studio** under Quick connect. She finds the model by herself.

**Ollama** works the same way: install it from [ollama.com](https://ollama.com), pull a model, start it with `OLLAMA_ORIGINS=*` set so the browser may reach it, and press **Ollama** in her Settings.

If you would rather not run a model, Settings also offers **OpenAI**, **OpenRouter** and **Groq** with a key of your own. That is quicker to set up, but what you say then goes to that company, so it is not the private way.

## 4. What she keeps, and where

Everything she keeps, the notes she makes about you so that she remembers you, your conversations, your readings and the passages you keep, is stored in your browser for that folder, and nowhere else. **What Kaja remembers**, at the foot of the menu, shows every note, lets you put any of them right, and forgets them when you ask.

To keep it safe from a browser being cleared, press **Choose her folder** when she offers it, and pick this folder: she then also writes what she keeps there, as ordinary files you can back up with everything else.

## 5. On your phone, and keeping her up to date

On a phone, the simplest Kaja is the website, [kajakernel.com](https://kajakernel.com), which installs to the home screen like an app and keeps what she knows in that phone's browser in the same private way.

Her repository is updated with every build. To bring your copy up to date, download it again over the same folder (or `git pull`). What she knows about you is in your browser, not in the files, so it stays.

## 6. Making her your own

She is plain HTML, CSS and JavaScript with no build step, so she can be read and changed with any editor. Her writing lives in the `*-data.js`, `ktab-*.js` and `book-*.js` files, and the app in `kaja-*.js` and `index.html`. The code is under the MIT licence; the writing is under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (see the licence files).
