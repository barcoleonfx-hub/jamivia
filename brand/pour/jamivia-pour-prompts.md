# Jamivia · "The pour" · Gemini / Veo prompt pack

**Goal:** one 8-second clip of a scoop of powder pouring into a glass of water and dissolving almost clear. The website plays it frame by frame as visitors scroll.

**Attach to Gemini:** `jamivia-pour-storyboard.png` (timing and framing only, not the look).

**Make two versions:** wide 16:9 (computers) and tall 9:16 (phones). Same scene, different framing.

---

## Step 1: make the first frame (still image)
Start with a perfect still. Then animate it in Step 2, so the glass, light and stone stay exactly as you chose.

**Prompt (16:9):**
> Photorealistic editorial product still, 16:9. A clear, thin-walled, straight-sided glass tumbler, two-thirds full of still water, standing in the centre of a pale travertine stone surface. A natural light-wood bamboo measuring scoop holding a level mound of fine, matte, off-white powder enters the frame from the top right, tilted slightly towards the glass, as if held just out of shot. Soft morning window light from the left, gentle shadow falling to the right. Warm neutral stone background, softly out of focus, with a very subtle deep forest green (#1E392C) tone in the far background shadows. Calm, minimal, premium (Aesop / Kinfolk aesthetic). Camera at glass height, locked off, 85mm lens, shallow depth of field. No text, no logos, no labels, no hands, no people.

**Prompt (9:16):** the same text, with *"9:16, the glass in the lower half of the frame, extra space above it for the scoop"* in place of *"16:9"*.

Generate 4 and pick the one with the cleanest glass and the most natural light. Ask for fixes in plain words, e.g. *"make the water still, no bubbles"* or *"less green in the background"*.

---

## Step 2: animate it (Veo, image to video)
Upload your chosen still as the **first frame**, attach the storyboard, and use:

> Use the attached image as the first frame. Locked-off camera: no camera movement, no zoom, no cuts. 8 seconds, real-time, calm and smooth.
> 0–2 s: everything still, only the light shimmering faintly on the water.
> 2–3 s: the bamboo scoop slowly tilts and the fine off-white powder begins to slide out.
> 3–5 s: the powder falls in a soft, continuous stream into the water and blooms into a pale, soft cloud just below the surface, drifting slowly downwards.
> 5–7 s: the cloud gently swirls and thins out as the powder dissolves. The water becomes almost clear, with only the faintest haze.
> 7–8 s: the scoop moves out of frame. A still glass of almost clear water, with a small glint of light on the rim.
> Physically realistic fine-powder behaviour. No foam, no bubbles, no fizzing, no splashing, no thickening, no colour change. Soft morning light, warm neutral stone, premium editorial look. No text, no logos, no labels, no people, no hands. Silent: no music, no sound.

**If Veo has a negative prompt box:**
> hands, fingers, people, text, logos, labels, foam, bubbles, fizz, splash, gel, thick liquid, coloured water, camera shake, zoom, cuts, fast motion, music

Generate 3–4 takes of each version and keep the best.

---

## Pick the best take: checklist
- [ ] The camera never moves (essential: the website scrubs it frame by frame).
- [ ] The glass stays perfectly still and doesn't change shape.
- [ ] The powder looks fine and matte, not like sugar, salt or flour clumps.
- [ ] No foam, no bubbles, no colour, no thick or gloopy water.
- [ ] It ends on almost clear water that looks believable.
- [ ] No hands, text or logos have crept in.
- [ ] Quality: 1080p or 4K, MP4, at least 24 frames per second.

**Honesty check before it goes live:** when G&G's sample arrives, stir one scoop into 250 ml of water and compare. If the real drink stays slightly cloudy, ask Gemini for *"water slightly hazy, not fully clear"* so the video matches the product.

---

## Send me
1. The wide video (16:9) and the tall video (9:16), as MP4s.
2. The still from Step 1, as a fallback image for slow connections.

I'll turn them into the scroll scene with the captions (*"One level scoop." · "Stir into 200–250 ml of water." · "No sweeteners. No flavourings." · "Thirty seconds. Once a day."*), a phone version and a still fallback.
