# Page translations

English Astro pages are the source. After Astro builds them, the localization integration publishes the same routes under `/fr/` and `/ar/`, with translated page text, navigation and accessibility labels. Media URLs and fragment IDs are shared. The site serves the translations as HTML.

- `fr.json` and `ar.json` hold the source-to-translation catalogs.
- `editorial.json` holds reviewed copy in French and Arabic, in that order. Changes here override the catalogs.
- `src/data/ui-locales.json` holds labels also needed by browser features such as search, the gallery and the bag.

When English copy changes, run this from `site/` to collect the current source strings:

```sh
DREAMER_LOCALE_EXTRACT=/tmp/dreamer-locale-keys.json npm run build
```

Add any missing entries to both catalogs or to the appropriate override file, then run `npm run check` and `npm run build` normally. A missing translation stops a production build and reports the source sentence and route. The build has no translation-service dependency.
