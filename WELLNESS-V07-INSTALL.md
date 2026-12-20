# Herbal Rancher Wellness v0.7

## Try the Studio

Download the separate `Wellness-Studio-v0.7.html` file, then open it in a browser. This standalone copy includes compressed local videos and the Studio’s audio. YouTube mixes need an internet connection and may require the hosted site. Your browser may restrict saved favorites when opening a local file.

## Update an existing v0.6 site

1. Back up local changes and extract `Herbal-Rancher-Wellness-v0.7.zip` outside the repository.
2. Merge the extracted `assets` and `wellness` folders into the repository root beside `_config.yml`. Replace just the three matching files listed below. Keep the existing videos, music, captions, movement animations and other site files. The install note and standalone HTML can stay outside the repository.
3. Run `bundle exec jekyll serve` from the repository root. Open [Fitness Studio](http://localhost:4000/wellness/fitness/). Use Ctrl+F5 if the previous page is cached.
4. Review the local changes before publishing.

The three updated files are `wellness/fitness/index.html`, `assets/js/wellness.js` and `assets/css/wellness.css`. This incremental update requires the rest of v0.6.

## Use the timer and calorie estimates

- Choose lb or kg and enter a weight to see estimates. Switching units converts the entry. The Studio does not save your weight or calorie results. You can use the timer with the weight field empty.
- Select Light or Moderate to describe your effort. The work / recovery setting controls the time split. The music tempo does not change calorie estimates.
- Leave minutes blank and enter 30 seconds for 00:30. Enter 15 minutes and leave seconds blank for 15:00. Each cleared field displays 00 when you leave it. If both are empty, Start stays disabled at 00:00. The valid duration is 00:01 through 99:59.
- **Projected finish** estimates active calories for the full routine. **Burned so far** estimates active calories for elapsed exercise, warm-up, recovery and cool-down. Pausing stops both the clock and the count. Resume continues where you left off.
- **Finish early** keeps the elapsed portion. At the end, **Active calories** shows energy above rest. **Total incl. rest** includes resting energy for that same elapsed time. These figures overlap, so do not add them. Reset clears the result and keeps your settings.
- In Workout music, choose Praise & Power and Load selected. Check **I’m exercising along with this video** to see separate active-calorie estimates for the video. The video counter excludes pauses and time skipped by seeking. It clears when you unload the video. The timer and video pause each other.

## Make a routine

Open **Build a workout & manage favorites**. Add floor or rebounder exercises and choose work and recovery seconds. Reorder the list and select **Use this sequence**. Set the overall timer below it. The sequence repeats or shortens to fit. A change of surface automatically pauses the timer. Get into position before pressing Resume.

Save a named favorite to keep its sequence in the current browser. The 28-day and 90-day programs repeat a seven-day rotation with a rest day. Mark each completed day yourself. Favorites and program progress use local browser storage when available.

## How to read the estimates

The Studio uses approximate adult activity intensities from the [2024 Adult Compendium of Physical Activities](https://pacompendium.com/conditioning-exercise/) and [MET conversions](https://pacompendium.com/unite-conversions/). For each phase it multiplies METs by body weight in kilograms and hours. It subtracts one MET for the active portion. The movement matches, especially for rebounding and videos, are approximations. The Studio cannot sense your actual exertion. Changing weight or effort recalculates the whole session. Expand **How calorie estimates work** for the assumptions.

## Verification

Simulations covered both blank fields, time limits, unit conversion, pauses, early finishes, surface changes, saved routines, playback controls and a full 192-case comparison of projected and final active calories. The standalone HTML structure, embedded media, scripts and update archive were checked. Live browser playback, external embeds, device voices and a full Jekyll build remain unverified.
