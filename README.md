# For You, Syence • 23 December

This portrait birthday site uses HTML, CSS, JavaScript and original SVG illustrations. No build or package installation is required. The main experience is in English.

## Add music before sharing

Put your own audio in the existing `media` directory, next to `index.html`. Use the following exact filenames, including lowercase letters and hyphens.

| File | Purpose |
| --- | --- |
| `media/background.mp3` | Looping background music |
| `media/track-1.mp3` | To start your day |
| `media/track-2.mp3` | On the way home |
| `media/track-3.mp3` | Before you fall asleep |

Add only the files you plan to use. To use a different filename, update the matching `musikLatar` or `playlist[].file` value in `personal.js`. Keep paths relative to the project directory. Use audio you have permission to share. The ZIP includes no recordings.

The site detects available files. The recipient taps the music note or a playlist title. There is no upload dialog. Background music repeats until paused or switched, and playlist songs advance in order. Audio pauses while the microphone is active. If no files are available, the player stays hidden and the playlist displays the song titles without playback controls.

Include the MP3 files in the deployment. Adding files to an extracted ZIP does not change a previously deployed website. Reload the site after deploying the updated project.

## Review the letters

1. Open `index.html` or serve the folder locally with `python -m http.server 8000` and open [localhost](http://localhost:8000).
2. Enter `231203`, tap the envelope, then scroll to **A Letter for You**.
3. The birthday letter is always visible in that section. **Open a Secret Message** appears after the signature. The separate message opens only by choice and has its own scroll area. Close it with the top-right button or Escape. Reading it is optional.
4. To edit the birthday letter, change the strings under `surat` in `personal.js`. The personal message is stored in `surat.secretMessage`. Keep the surrounding backticks and a blank line between paragraphs. Set the value to an empty string to remove the invitation.

**Privacy.** Both letters, the code and the photos are stored in the static project. Anyone with access to the source can read them. The button and six-digit code are part of the presentation. Keep the repository private and use access-controlled hosting for private content. A public site exposes its deployed files. Do not publish the Git history if you want to remove earlier personal content.

## Personalize the gift

- Keep the existing property names in `personal.js` so the site can read your settings. Save the file as UTF-8.
- The five entries in `buket` correspond to the flowers at the top, left, right, front left and front right.
- Replace the paths under `foto` with your own images. Each card has alternate text and a caption. Tap a picture to view the full frame.
- `alasan` holds the notes in the jar. They appear in random order without repeating until the collection is exhausted. `akhir` is the final wish.
- The floating petals and lighting run independently of scrolling. When the device requests reduced motion, tap **Enable full motion** to use full animation for this tab.

## Test on a phone

Use an HTTPS address. At the cake, make a wish before starting the microphone. Allow microphone access, let the sound level settle, then blow gently for about one second. The browser analyzes sound locally. It does not record or upload it. If the sensor is unavailable, permission is denied or a breath cannot be detected, a touch alternative appears.

Tap the jar or enable shake detection and gently shake the phone. Read at least one note, close it, then scroll to the bottom for the last birthday wish.

## GitHub

This folder is a local Git repository with a `main` branch. Open the extracted folder with GitHub Desktop, commit your audio and other edits, then publish the repository privately. If you use the GitHub CLI and have no remote yet, run these commands in the project folder after adding your files.

```sh
git add .
git commit -m "Add birthday media"
gh auth login
gh repo create december-bloom --private --source=. --remote=origin --push
```

If a remote already exists, commit your changes and use `git push`. Deploy the website files from the repository root using your chosen host. Never upload the hidden `.git` directory as web content.

The included Cormorant Garamond, DM Sans and Caveat fonts have their SIL Open Font License files in `fonts/`.
