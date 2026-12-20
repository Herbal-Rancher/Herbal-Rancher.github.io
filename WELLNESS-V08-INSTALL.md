# Herbal Rancher Wellness v0.8

## Open the Studio

For a quick look, download the separate `Wellness-Studio-v0.8.html` file and open it in a browser. The local videos, animated coaches, instrumental tracks and walking beats are included. The YouTube mixes require internet access and may require the hosted site.

## Install over v0.7

1. Back up your local changes. Extract `Herbal-Rancher-Wellness-v0.8.zip` outside your repository.
2. Merge the extracted `assets` and `wellness` folders into your existing v0.7 repository beside `_config.yml`. Replace the four matching files below and leave all other files in place. The previous music, video files, captions, track catalogs, navigation and site layout are still required.
3. Start the site with `bundle exec jekyll serve`. Visit [Fitness Studio](http://localhost:4000/wellness/fitness/) and press Ctrl+F5 to refresh cached assets. Review the changes before publishing.

| Updated file | What changed |
| --- | --- |
| `wellness/fitness/index.html` | Workout, music, library, builder and program views |
| `assets/css/wellness.css` | Layout, controls, large view and mobile sizing |
| `assets/js/wellness.js` | Timer, music, calories and custom sequences |
| `assets/js/wellness-walk.js` | Six updated animated coaches |

The installation note, HTML preview and optional coach video can stay outside your repository.

## Start a workout

Choose your routine and duration, choose an effort and press **Start workout**. Blank time fields count as zero. A zero duration disables Start. Open **Coach & preferences** to choose a coach by portrait, enable English coaching or adjust the animation. Select **Expand** to make the workout larger.

| Effort | Work | Recovery | Matched beat during work |
| --- | ---: | ---: | ---: |
| Light | 20 sec | 40 sec | 90 BPM |
| Moderate | 40 sec | 20 sec | 110 BPM |
| High | 50 sec | 10 sec | 130 BPM |

The same effort sets work intervals, calorie assumptions and matched music. The last interval of a timed routine can shorten to fit. Enter your weight for estimates. The Studio does not save weight or calories. The estimates use approximate activity intensities and cannot measure your actual exertion. See **How calorie estimates work** at the bottom.

## Use your own sequence

1. Choose **Build a workout**. Add each movement with its surface, effort, work and recovery. You can edit, reorder and remove movements. Changing the seconds suggests the nearest effort based on the fraction of time spent working. Check that choice before adding it.
2. Set the number of rounds and choose whether to include one minute each of warm-up and cool-down. The displayed total includes every recovery, even the last one. Save a favorite if you like.
3. Choose **Use this sequence**. You will return to **Custom Workout** with the exact total and the sequence expanded above the timer. The custom timing replaces the usual presets. Select **Edit this sequence** to make changes. A floor-to-rebounder switch pauses the timer until you resume.

Favorites saved in v0.7 retain their exercise times on the same browser and site. Review the default one round and warm-up options before applying an older favorite. Programs and favorites use browser storage, which may be restricted for local files. **Programs** opens the 28-day and 90-day plans. Choose the current day or mark a completed day yourself.

## Music and videos

- **Match my effort** plays a Studio beat when you start. Warm-up, recovery and cool-down use 90 BPM. The matched animated coach follows the audio position and can take several beats per movement. Follow a comfortable pace.
- To pick an instrumental, open **Workout Music**, select a track and choose **Load selected**. Keep the matching box checked to adjust its speed with your workout. Uncheck it for the original tempo. Running at 160 BPM is a manual option. The local audio follows pause, resume and finish. Choose **No music** for silence.
- Select **Praise & Power · Videos**, choose a video, press **Load selected**, then **Full screen**. Use the player to start playback. If the browser declines full screen, the video expands within the page. Select **Exit** or press Escape to return. Playing a local video pauses the guided workout. The optional follow-along counter is separate and uses the video's effort setting.
- Follow-along videos and YouTube mixes keep their original timing. YouTube playback is controlled separately in its player. **Movement Library** opens from the top shortcut and collapses by clicking the section heading.

## Checks

Simulated timer, effort, music and calorie tests covered 216 routine combinations, mixed-surface custom workouts, previous favorites, blank times, pauses, rest intervals, videos and large-view controls. All 108 coach and movement combinations were exercised with the canvas renderer. The standalone assets and update archive were checked. A live Jekyll build, browser audio playback, YouTube embeds, device voices and native full screen remain unverified.
