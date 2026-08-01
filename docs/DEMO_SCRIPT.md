# Demo video script, target 2:20

Use this as the final recording script only after the live gates in
[`SUBMISSION_CHECKLIST.md`](SUBMISSION_CHECKLIST.md) are complete. The final video must show a fresh
YouCam `cloth-v3` result. Fixture mode is suitable for rehearsal, but it must remain visibly labelled
and must not be narrated as YouCam evidence.

## 0:00-0:16 | The resale problem

**Screen:** Open the public ReThread URL while signed out. Hold on the headline and the three-part
workspace.

**Narration:**

“Secondhand clothes are one-of-one. A visual preview can answer how a piece looks, but only the
seller's measurements and garment facts can answer whether it is likely to fit. ReThread keeps those
two kinds of evidence separate.”

## 0:16-0:42 | One item, complete context

**Action:** Select **Wool field coat**, then **Washed linen overshirt**, and return to **Indigo chore
jacket**. Let the preview, price, chest, length, condition, material, and return window update.

**Narration:**

“A shopper can compare three project-owned, unbranded garments. Every selection carries its own
seller-measured chest and length, condition, material, and return window, because resale confidence
cannot come from an image alone.”

## 0:42-1:20 | Fresh YouCam virtual try-on

**Screen:** Confirm the status reads **Live YouCam mode**. Click **Visualize this piece**. Show
**YouCam task running**, then the returned preview. If polling creates dead time, keep the original
screen recording and shorten only the wait in the edit.

**Narration:**

“This is a fresh YouCam AI Clothes Virtual Try-On task for the indigo jacket. ReThread sends only an
allow-listed garment ID to its server route. The server constructs the project-owned HTTPS image
URLs, creates an `upper_body` task, and polls until YouCam returns the result. The API key never
reaches the browser.”

**Action:** After **YouCam preview returned** appears, toggle **Original**, then **Virtual try-on**.

**Narration:**

“The shopper can compare the original synthetic model image with the returned visual preview.”

## 1:20-1:47 | Honest evidence boundary

**Screen:** Scroll to **What the preview helps with** and **What measurements decide**. Keep the
sentence “The preview shows appearance, not exact physical fit” visible if possible.

**Narration:**

“ReThread does not turn virtual try-on into an exact-fit promise. The preview helps with silhouette,
colour, texture, and styling. Seller measurements still decide ease, length, and mobility.”

## 1:47-2:05 | Save the decision

**Action:** Click **Save look**, open **Saved looks**, and show the indigo jacket with its price.

**Narration:**

“Once the visual and factual evidence agree, the shopper can save the one-off piece without losing
its context.”

## 2:05-2:20 | Close

**Screen:** Return to the full workspace or the ReThread headline.

**Narration:**

“ReThread gives circular-fashion retailers a more credible virtual try-on: appearance from YouCam,
fit facts from the seller, and a clear boundary between them.”

## Recording evidence checklist

- [ ] Public HTTPS app opens in a signed-out browser and requires no judge login.
- [ ] Status says **Live YouCam mode** before the recorded action.
- [ ] A fresh task reaches **YouCam preview returned**; preserve task ID and UTC time separately
      without exposing the API key or account metadata.
- [ ] Original and Virtual try-on views both appear in the final cut.
- [ ] No fixture status is shown or described as live evidence.
- [ ] Browser console and network panel contain no credentials, private account data, or personal
      images.
- [ ] Final runtime is between one and three minutes, and playback works while signed out.

If the live task fails, stop the final take and preserve the error as diagnostic evidence. Do not swap
in a fixture result while narrating it as a YouCam response.
