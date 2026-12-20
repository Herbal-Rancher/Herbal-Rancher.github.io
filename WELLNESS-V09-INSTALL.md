# Herbal Rancher Wellness v0.9

## Try it

Download `Wellness-Studio-v0.9.html` and open it in a browser that runs JavaScript. It includes the local coach animations, audio, videos and captions. A file preview may block scripts. On a phone, the hosted Fitness Studio is the easiest way to use a consistent address for your saved favorites. YouTube needs internet access.

`Wellness-Beat-Cues-v0.9.mp4` is a short demonstration of the visual count at three tempos. It uses Studio coaches and music.

## Install over v0.8

1. Back up your local edits. Extract `Herbal-Rancher-Wellness-v0.9.zip` outside the site repository.
2. Merge the extracted `assets` and `wellness` folders into the repository root next to `_config.yml`. Replace just the three files below. Keep all v0.8 audio, videos, captions, animation scripts, navigation and other files in place. The separate preview, example video and this guide can stay outside the site.
3. Run `bundle exec jekyll serve` from the root and open [Fitness Studio](http://localhost:4000/wellness/fitness/). Refresh cached assets with Ctrl+F5. Review your site before publishing.

| Updated file | Contents |
| --- | --- |
| `wellness/fitness/index.html` | Favorites, builder, captions, music controls and help |
| `assets/js/wellness.js` | Editing, music start, saved preferences and timing |
| `assets/css/wellness.css` | Small-screen layout, inline editing and caption styling |

## Build, edit and start

1. Choose **Build a workout**. Enter a name, add exercises, set rounds and choose the optional one-minute warm-up and cool-down.
2. Select **Edit** on one movement or **Edit all**. Change the surface, exercise, effort, work seconds, recovery seconds or beat. Switching surface changes the list of valid exercises. The preset button resets the timing and tempo for that row. You can also adjust the name, music, rounds and warm-up option. Check the updated total, then press **Done editing**. Cancel edits restores the previous values.
3. **Use this sequence** applies the draft for this session. **Save favorite** saves it and loads it into Today’s workout. Use **Update favorite** to rename or edit an existing entry. **Save a copy** keeps the original. To delete one, choose it in the builder and confirm Delete.
4. The **My favorite workouts** picker appears in Today’s workout after your first save. Select a name and press **Start workout**. **Edit this sequence** opens the selected routine for changes.

Favorites and program progress use the previous browser storage key. The same browser profile and same site address can read earlier entries. Different devices, browsers, private windows, local HTML filenames and hosted sites can have separate storage. There is no cloud sync. The Studio does not save body weight or calories.

## Music

**Workout Music → Music for all favorites** sets the shared soundtrack. In the builder, **Follow favorites** uses this choice. Select a different option for a single workout to override it. The main music selector also lets you change your choice for today.

- **Match each exercise** uses a local beat. Light, Moderate and High default to 90, 110 and 130 BPM. A custom row can use 70–160 BPM. Warm-up, recovery and cool-down use 90 BPM.
- **Studio mix** alternates the two Studio instrumentals. You can also choose either one directly. Matched music adjusts tempo with each exercise. Music speed does not determine calories.
- **No music** keeps the visual count. Under Workout Music, you can select another local track and uncheck matching to keep its original tempo. Start workout loads and plays the queued track. Load selected lets you preview it.
- Local audio follows pause, resume and finish. If playback is blocked, tap **Play music**. Follow-along videos and YouTube use their own Play buttons and original pace.

## Captions and small screens

**CC** defaults to on. The coaching line displays the phase instructions. Devices that supply speech word boundaries can underline the spoken word. The four visual beats follow local audio playback or use the exercise clock in silence. Reduced motion keeps the count static. The screen reader announcement uses the full coaching line, without reading every beat.

**Rejoice & Rebound** shows inline English captions from the recorded narration. The other two local videos use existing on-screen cues. YouTube captions depend on each video. The Studio does not transcribe song lyrics.

On narrow screens, setup and coaching stack vertically. The exercise editor uses two timing fields per row. Press Expand to enlarge the workout. Movement Library opens and closes like the two help sections below it.

## What was checked

Automated simulations covered 216 timer and effort combinations, 108 coach and movement combinations, old favorites, editing, copying, canceling, grouped music, track rotation, pause, captions and tempo changes. Text and control widths were checked mathematically at 11 widths from 320 to 1024 pixels. The standalone assets, script syntax, video and archive were checked. No physical phone test, live browser rendering, Jekyll build, external embed or device voice test was available.
