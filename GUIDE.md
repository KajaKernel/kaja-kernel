# Your own Kaja, on your own computer

Kaja Open Kernel is the whole of Kaja in a folder. The lens is in it, and the schools, a library of more than a thousand pages, the office, the studio, the games and the quiet places, and somebody to talk with. Nothing about you leaves your computer unless you choose a company's model to talk through. There's no account and no sign-in, and the only thing there is to install is a model of your own, if you'd like her to talk.

It takes about twenty minutes, and most of that is waiting for the model to come down.

## 1. Get her

Download [her folder from GitHub](https://github.com/KajaKernel/kaja-kernel) as a ZIP (the green **Code** button, then **Download ZIP**), and unzip it somewhere you'll keep it. Leave the folder where it is afterwards, because your browser remembers what she knows about you by the folder's address, and moving it would start her afresh.

## 2. Open her

Double-click `index.html`, and that's all there is to it. Your browser will ask each time before she can hear you through a microphone, since it can't remember a permission for a page that was opened from a folder.

<details><summary>If you'd like it to ask about the microphone only once</summary>

The folder has to be served to your browser rather than opened by it, and that's one line in a terminal, typed in the folder itself:

```
python -m http.server 8000
```

Then open **http://localhost:8000**. Python is on most Macs and Linux machines already, and it's a free download from python.org for Windows.
</details>

## 3. Give her a voice to think with

The lens, the library, the schools, the rooms and the games all work as they are. To talk with her you need a language model, and the private way is to run one on your own machine.

**LM Studio** is the easiest, and it runs on Windows, a Mac or Linux:

1. Install it from [lmstudio.ai](https://lmstudio.ai).
2. Download a model in it. With 16 GB of memory on your graphics card, `openai/gpt-oss-20b` is quick and thoughtful, and it's the one she looks for first. With 24 GB you could have `Qwen3 32B` or `Gemma 4 26B`, which take longer over an answer and say more in it. With less than 16, choose one of about 4 to 8 billion parameters, and she'll be good company all the same.
3. In LM Studio's **Developer** tab, start the server and turn on **CORS**.
4. In Kaja, open **Settings**, and under **Who she talks through** press **LM Studio**. She'll find the model by herself.

**Ollama** works the same way. Install it from [ollama.com](https://ollama.com), pull a model, start it with `OLLAMA_ORIGINS=*` set so that your browser is allowed to reach it, and press **Ollama** in the same place.

If you'd rather not run a model, **Custom API** in the same place takes a key of your own for a company's model, such as OpenAI's, OpenRouter's or Groq's. It's quicker to set up, and what you say then goes to that company, so it isn't the private way.

## 4. What she keeps, and where

She makes notes about you so that she remembers you, and she keeps those, your conversations, your readings and the passages you've marked in your browser, for that folder, and nowhere else. **What Kaja remembers**, at the foot of the menu, shows you every note and lets you put any of them right, and she'll forget them when you ask.

A browser can be cleared, and everything in it goes when it is. When she offers it, press **Choose her folder** and pick this folder, and she'll write what she keeps there too, as ordinary files that you can back up with everything else.

## 5. On your phone, and keeping her up to date

On a phone the easiest Kaja is the website, [kajakernel.com](https://kajakernel.com), which you can put on the home screen like an app, and it keeps what she knows in that phone's browser in the same private way.

Her folder on GitHub is brought up to date with every build. To have the newest, download it again over the same folder, and what she knows about you will still be there, because it's in your browser and not in the files.

## 6. Making her your own

She's written in HTML, CSS and JavaScript with nothing to build, so you can read her and change her in any editor. Her writing is in the `*-data.js`, `ktab-*.js` and `book-*.js` files, and the rest of her is in `kaja-*.js` and `index.html`. The code is under the MIT licence, and the writing is under Creative Commons Attribution-NonCommercial-ShareAlike 4.0 (see the licence files).
