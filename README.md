# belairpalace.vercel.app — 1 Senderos Canyon update

Drop these files into the existing Next.js (App Router, Tailwind) project.

## What's here

| Path | What it does |
|---|---|
| `src/config/scenes.manifest.ts` | Replaces `BELAIR_PALACES_SCENES` with `SENDEROS_SCENES`. Every figure matches the PPM, Executive Summary and Due Diligence Brief. Each scene carries a `disclosure` line. |
| `src/config/parcels.ts` | Illustrative positions of the 17 proposed lots and founding parcels S-1 to S-5, matched to the scene images. |
| `src/components/MasterPlanComparison.tsx` | The before/after slider, relabeled: 263.89 acres today vs. the proposed enclave concept. The slider handle is now keyboard-focusable. |
| `src/components/MasterPlanMap.tsx` | **New.** Clickable parcel map: 17 lots, founding-parcel filter, details panel. |
| `src/components/ScenePlayer.tsx` | Scene video plus narrative/specs/disclosure. Fires the sensory cue once per scene. |
| `src/app/api/sensory-dispatch/route.ts` | Forwards cues to `SENSORY_BRIDGE_URL`. Does nothing if the variable is unset. Accepts only the three known scent profiles. |
| `src/app/data-room/page.tsx` | **Data-room gate.** Request form with an NDA, a not-an-offer acknowledgment and the investor's chosen verification route. |
| `src/app/api/data-room/request/route.ts` | Sends each request to your webhook with a sponsor-only approval link. |
| `src/app/api/data-room/approve/route.ts` | You open the approval link and get a 30-day access link to email to the investor. |
| `src/app/data-room/access/route.ts` | The investor's link sets an httpOnly cookie and opens the vault. |
| `src/middleware.ts`, `src/app/data-room/vault/page.tsx` | Protected document list, marked noindex and no-store, with the viewer's email stamped on the page. |
| `public/media/scenes/*` | The four scene MP4s, posters, and the two comparison stills. |

## Environment variables (Vercel → Settings → Environment Variables)

- `DATA_ROOM_SECRET`: 32+ random characters (`openssl rand -base64 48`). Required.
- `DATA_ROOM_WEBHOOK_URL`: where access requests go (a Zapier/Make hook that emails you, or a Slack incoming webhook).
- `DR_DOC_PPM`, `DR_DOC_SUBSCRIPTION`, `DR_DOC_JOINDER`, `DR_DOC_DILIGENCE`, `DR_DOC_TITLE`, `DR_DOC_MODEL`, `DR_DOC_BUDGET`: links to the documents in private storage. Leave one unset and it shows "Coming soon".
- `SENSORY_BRIDGE_URL`, `SENSORY_BRIDGE_TOKEN`: optional; for the on-site diffuser hub.

## Usage

```tsx
import { SENDEROS_SCENES } from '@/config/scenes.manifest';
import { MasterPlanComparison } from '@/components/MasterPlanComparison';
import { MasterPlanMap } from '@/components/MasterPlanMap';
import { ScenePlayer } from '@/components/ScenePlayer';

const s1 = SENDEROS_SCENES[0];
<MasterPlanComparison rawLandImage={s1.media.rawSiteImage!} masterPlanImage={s1.media.masterRenderImage!} />
<MasterPlanMap />
{SENDEROS_SCENES.map((s) => <ScenePlayer key={s.id} scene={s} />)}
```

## Compliance notes built into the code

- The gate grants access to **documents**. Under Rule 506(c) it does not verify accredited status. Verify each investor (third-party letter or document review) before you accept a subscription, and keep the records.
- No resort key count, golf-designer name, 239-acre or $1.5B figure appears anywhere. Add one only if a signed agreement or an updated offering document supports it.
- Remove any earlier pages that still show the old figures.
