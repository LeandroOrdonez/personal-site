# Leandro Ordóñez Ante

## Brief
A personal website connecting data engineering practice, distributed-systems research and practical writing. Audience assumption: engineering collaborators, researchers and prospective employers. English-first redesign with the existing English and Spanish archive preserved locally. Source truth is the owner's website and direct updates. The owner confirmed the current role: Full Stack Data Scientist at Realo (Immoweb) in Gent, Belgium, building pipelines that gather Belgian real estate listing data. No fabricated credentials, metrics, client logos or projects.

## Concept exploration
Scores are originality / fit / feasibility / portability (lower portability is better).

1. Query space (profession): a point field resolves into an ordered multidimensional structure. Signature: switch the field between raw and structured states. Emotion: curiosity followed by clarity. Screenshot: sculptural point field meeting oversized plain-language type. Anchor: doctorate on interactive queries over multidimensional data. 4 / 5 / 5 / 2.
2. Between places (culture): a two-column correspondence between Colombian entrepreneurship and Belgian research. Signature: parallel timelines converge. Emotion: human, connected. Screenshot: continental correspondence. Anchor: BitBang in Latin America and UGent in Belgium. 4 / 4 / 4 / 2.
3. The working margin (formal): research annotations expand beside precise technical prose. Signature: an annotation becomes a full research article. Emotion: thoughtful, rigorous. Screenshot: one large research sentence and its marginalia. Anchor: the existing scrapbook and publications archive. 3 / 4 / 5 / 3.

Chosen: Query space, because the owner's actual research becomes the site's physical behavior, without presenting decorative numbers as real measurements.

Additional grounded territories considered: dimensional atlas, conference proceedings, industrial process sheet, and spatial query sculpture (the seventh grounded candidate, equivalent to the chosen query-space direction). Impeccable seed reference: seed:5eede2db306909d9. User explicitly delegated design decisions, so no decision questionnaire. Challengers declined: glyph terminal (misrepresents research as cyberpunk), bitmap specimen (prioritizes lettering over research), woven brocade (indirect metaphor), cloud quarry (fictional material), oscilloscope (wrong instrument), depot blind (transportation grammar). Keep their disciplines, not motifs: coordinated state, typographic courage, traceability, spatial depth, stable structure, clear active navigation.

## Concept card
Idea: Make complex data understandable.
Metaphor: A multidimensional query space, moving from a field of points to a structured surface.
Signature: An original SVG point sculpture resolves between two states, using one GSAP ticker driver and a keyboard-accessible toggle. A lighter version survives reduced motion.
Emotion: Clear-minded curiosity in the first three seconds.
Motion verb: Resolve into place.
Screenshot: Oversized black headline beside a violet point sculpture on a pale mineral ground.

## Art direction
Physical scene: A colleague opening a researcher's personal site in daylight, reading thoughtfully rather than watching a cinematic showreel. Light mineral ground supports reading; a dark biography section changes the rhythm.
Palette: ground #f5f5f2; ink #20221f; muted #62645e; line #d8dad2; accent #6552c8; curtain #ded9f3. Secondary project field uses #e3e9b4, derived from the diagram's annotation highlight, not a second CTA color. Alternative theme (`data-theme="midnight"`, header toggle, persisted in localStorage): navy #13285A ground, pink #ECD6DC ink and curtain fields, orange #FF5A12 accent.
Type: Google Fonts Manrope, display and text, 400/500/600/700/800; IBM Plex Mono, labels and actual technical categories, 400. Both self-hosted with next/font. Display clamp(3.4rem, 7.7vw, 8rem), leading .98, tracking -.065em; section clamp(2.6rem,4.6vw,4.7rem), leading 1.04, tracking -.05em; body 17px/1.6, tracking -.01em; UI 13px/1.45.
Grid: 12 columns, 32px gutters, max-width 1560px; 4 columns and 22px gutters on phones. Align hero, section headings and footer to the same left edge. Rhythm: hero 700px; work spacious; publications compact; about generous; footer quiet.
Shape: 8px surface radius; pills only for topic chips and the primary contact action.
Motion: power3.out family; 240ms hovers, 650ms resolve, 450ms page wipe. No loader because this is a reading-led site with no meaningful loading work. No GL: SVG keeps it crisp and cheaper on phones. Intro is visible by default, no content concealed before hydration. One GSAP clock drives Lenis and the point sculpture, with a small idle rotation paused offscreen and disabled under reduced motion. Page transitions use a resolving horizontal field. All page tweens and tickers are cleaned up on navigation.

## Composition
Home hero, poster + spatial composition:
```
NAME                         WORK RESEARCH ABOUT CONTACT
[Making data]                       [point sculpture]
[make sense.]                       [state control]
intro                     role / place          scroll
```
Selected work, asymmetric pair:
```
Selected work                     intro
[large purple EXPLORA field       ]
[title + context]                  [green MyFinance field]
                                  [title + context]
```
Publications, compact index:
```
Research, shared.             All publications
YEAR       TITLE                            JOURNAL  LINK
YEAR       TITLE                            JOURNAL  LINK
```
About, dark offset statement:
```
[large personal statement]        [biography]
[research / practice labels]      [toolkit + biography link]
```
Footer, typographic finale:
```
Have a good data problem?         Email me
NAME                       SOCIALS   SPANISH   COPYRIGHT
```
Inner pages: substantial title, topic metadata, original diagram or typographic artwork, readable single-column context, decisions and outcomes, related next project. Publications and scrapbook use full readable indices. 404 is an empty query result with explicit navigation back home.

## Genericness test
Rejected generic dark terminal, fake metrics, glowing AI blobs, logo walls and fabricated dashboard screenshots. Signature is an original mathematical point composition tied to multidimensional querying. Project artwork is explicitly conceptual, never a screenshot. Removed an unnecessary animated status badge: it would duplicate the sculpture's idle motion.

## Assumptions and boundaries
All factual work is sourced. Descriptive summaries are editorial adaptations, not invented results. No new factual placeholders. Fifteen original English and Spanish pages have been migrated locally, with thirteen optimized image assets. Original embedded Gist scripts become explicit source-listing links; the MyFinance demo is an honestly labeled static frame. No production deployment performed. Critic scoring must be labeled self-review unless an independent critic is actually run.

## QA and editorial decisions
Pass 1: seven page types reviewed from desktop, phone, reduced-motion, keyboard, hover and transition evidence. Problems found: mobile point-field updates reduced scroll performance to 30fps, two accessible-name mismatches, undersized inline links, one unbounded biography display word and a streamed 200 response for missing archive URLs. Fixed with compositor-only idle movement, consistent visible names, 24px inline targets with visible feedback, container-sized biography typography, and static route parameters with real 404 handling. Original imported article HTML is allowlist-sanitized, code regions are keyboard focusable, and all imported images have explicit dimensions.

Quiet inner pages intentionally remain still at rest: research reading should not compete with ambient animation. The homepage alone carries the live point field. No loader and no decorative status animation are intentional restraint, not missing work.

Pass 2: ten representative routes captured, including English and Spanish articles and the 404, followed by targeted confirmation of the remaining fixes. The regression suite passes 27 tests, including 320/390px phones, 768px tablets, 1024px and 1920px layouts. The 25-page metadata audit reports zero failures. Sampled throttled-phone LCP is 0.54–2.01s, scroll runs at 60fps in the headless test, and CLS is zero except the confirmed 404 at 0.017. No serious or critical axe violations, console errors, reduced-motion hidden text or invisible keyboard stops were found. The mechanical Impeccable detector returned no findings.

Self-review, not an independent jury: Design 8.2, Usability 8.3, Creativity 8.0, Content 8.2; weighted score 8.2/10. Evidence: dimensional point-field interaction, deliberately staggered project composition, coherent research artwork, accessible quiet reading pages, real preserved content and passing production measurements. The strongest future improvements are original project/process imagery and owner-confirmed project outcomes. The final accessory reduction was to replace continuous per-point geometry recomputation with restrained whole-field idle motion; essential interaction feedback remains intact.

The audit's two remaining warnings are editorial, not failures: the original Spanish homepage is short, and the original publications repeat co-author names as citations should. Preserve both rather than adding filler or altering author lists. Project covers are original conceptual illustrations, not product screenshots. Full MyFinance documentation includes an explicitly labeled still frame of its real demo.

