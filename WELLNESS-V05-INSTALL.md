# Herbal Rancher Wellness v0.5

## Install over v0.4

Commit or back up your existing local edits. Merge the _includes, assets and wellness folders into your Jekyll repository root, beside _config.yml. Keep the installation note and the separate standalone HTML preview outside the repository. The update changes the Wellness navigation, landing page, Studio, music route, CSS, workout code and video catalog. If you filled in YouTube IDs in assets/js/praise-videos.js locally, carry those values into the matching new entries during the merge.

Run `bundle exec jekyll serve` and visit http://localhost:4000/wellness/fitness/. Hard-refresh if you see old controls. This package relies on the original v0.3 media and v0.4 movement renderer. No changes to Security+, Network+, site configuration or _site are needed.

## Try the changes

- Open Movement library. Select Floor for 15 options or Rebounder for four. Side step appears in both, with different demonstrations. Previous and Next stay inside the selected surface. Floor means off the rebounder, including standing moves. Wall and stable-support exercises have extra labels.
- Switching routines selects the appropriate surface. The Movement library shortcut below the timer follows the current or next exercise. Selecting a demo does not alter the routine. Pause the workout before playing a practice demo.
- Try a 30-second timer test. The gentle warm-up, work, recovery and cool-down share the total duration. Enable English coaching and set the voice level for upcoming announcements. The device provides the voice.
- Under Music, select Studio originals. Load a track and press play. Instrumental volume is independent of coaching. YouTube players have their own volume controls.
- Praise & Power is now the follow-along section at /wellness/fitness/#videos. Existing /wellness/music/ bookmarks redirect there. Select a video and press play. This pauses the guided timer and stops any separate music. Starting or resuming the timer pauses the video.
- Rejoice & Rebound is a four-minute original instrumental with synthesized English speech, Scripture excerpts, and rhythmic cues in the video. Enable CC for English captions. The video has a fixed audio mix. The separate instrumental has no speech. Move with Joy and Strength for Today use on-screen coaching.
- To display a YouTube link after publishing, add the 11-character video ID to the matching title in assets/js/praise-videos.js. The button stays hidden while the ID is blank. No videos have been uploaded.

## Verification

Simulated tests covered the timer, both library groups, all six instructors, preview navigation, six existing YouTube IDs, track volume settings and video handoff. Media, script syntax and archive integrity were checked. Live browser playback, browser speech, YouTube permissions and a full Jekyll build remain unverified. Illustrated exercise cues are simplified and have not been professionally reviewed.
