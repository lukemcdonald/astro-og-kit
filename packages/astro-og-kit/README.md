# astro-og-kit

Build-time Open Graph images for Astro. SVG templates, rendered to PNG with [resvg](https://github.com/yisibl/resvg-js).

> [!WARNING]
> Experimental. Any release before 1.0 may break the API, so pin an exact version.

## Setup

```sh
npm install --save-exact astro-og-kit
```

**1.** Create `src/og.ts`. The font must be a TTF or OTF file in your project:

```ts
import { defineOg } from 'astro-og-kit'

export const og = defineOg({
  font: { family: 'Inter', files: ['src/assets/Inter.ttf'] },
})
```

**2.** Add the integration to `astro.config.mjs`. `site` makes the image URLs absolute:

```js
import ogKit from 'astro-og-kit/integration'
import { defineConfig } from 'astro/config'
import { og } from './src/og'

export default defineConfig({
  integrations: [ogKit(og)],
  site: 'https://example.com',
})
```

**3.** Render the tags in your layout's `<head>`:

```astro
---
import OgMeta from 'astro-og-kit/OgMeta.astro'

const { title } = Astro.props
---

<OgMeta title={title} />
```

Every prerendered page with `<OgMeta>` now gets its own image. On-demand pages don't, so pass them an `image` URL or prerender their images with [`og.route()`](examples/custom/src/pages/og/[...slug].png.ts).

## Templates

|                          `split` (default)                          |                              `cover`                              |                               Custom                               |
| :-----------------------------------------------------------------: | :---------------------------------------------------------------: | :----------------------------------------------------------------: |
| <img src="https://raw.githubusercontent.com/lukemcdonald/astro-og-kit/main/docs/split.png" alt="Title beside a photo" width="260" /> | <img src="https://raw.githubusercontent.com/lukemcdonald/astro-og-kit/main/docs/cover.png" alt="Title over a photo" width="260" /> | <img src="https://raw.githubusercontent.com/lukemcdonald/astro-og-kit/main/docs/custom.png" alt="Logo above a title" width="260" /> |
|                 [Example](examples/split/src/og.ts)                 |                [Example](examples/cover/src/og.ts)                |                [Example](examples/custom/src/og.ts)                |

Set colors, a logo, a footer, a photo, or a template in `defineOg()`, and override most of them per page on `<OgMeta>`. For a photo, pass the imported image, not its `.src`. Every option is documented in [the types](packages/astro-og-kit/src/types.ts), so your editor shows them too.

## Development

```sh
npm install
npm run verify   # format, types, tests
npm run examples # build the example sites
```

See [RELEASING.md](RELEASING.md) to publish.

## License

[MIT](LICENSE)
