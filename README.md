# lirays-website

The public website of LiRAYS Scada, for `liraysautomation.com`. It is static, in English, and in the
light theme.

```sh
pnpm install
pnpm dev      # http://localhost:4321
pnpm check    # types, style and format
pnpm build    # leaves it in dist/
```

`LAUNCH=1 pnpm build` is the build for the public. It fails while a page still has something pending,
such as a video or a legal text. The pages show it in a box with a dashed line.

| Where                        | What                                                                                                                       |
| ---------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| `src/site.ts`                | The addresses outside of the website, and those of the documentation that other pages link to                              |
| `src/pages/`                 | The pages, each with its texts                                                                                             |
| `src/pages/documentation/`   | The documentation, one `.md` for each page, with its facts at the top                                                      |
| `src/guide/`                 | The order of its menu, in `pages.ts`, where each page has to be, and its images. Its videos are in `public/documentation/` |
| `src/images/`, `src/videos/` | Captures of the program with a simulated plant. A video is an `.mp4` and its cover, a `.png` with the same name            |
| `src/brand/`                 | Copies of the exports of `lirays-brand`. Do not edit them                                                                  |
| `forms/download.css`         | The look of the form of GoHighLevel. It is pasted there, in Styles > Advanced > Custom CSS                                 |
| `emails/download.html`       | The email with the link of the download, also pasted there                                                                 |

The license is that of the newest version in `lirays-downloads`. Before there is one, it is the one of
`../lirays`.
