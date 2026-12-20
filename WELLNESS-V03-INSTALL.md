# Herbal Rancher Wellness v0.3

## Install on the existing Jekyll site

Use this update with Wellness v0.1 or v0.2 already installed. It includes the v0.2 Studio features. Commit or back up local edits before merging. Extract the ZIP at the repository root beside _config.yml. Merge the _includes, assets and wellness directories. Leave _site alone. There are no configuration, home page, Network+ or Security+ changes.

The update replaces the five Wellness pages, assets/css/wellness.css and assets/js/wellness.js. It adds _includes/wellness-nav.html, two supporting JavaScript files, one MP3 and one MP4. Retain all folders in the package. The Markdown installation note can stay outside your repository. Restart your local site with:

    bundle exec jekyll serve

Open http://localhost:4000/wellness/fitness/ and refresh with Ctrl+F5 if you see old controls. Test locally before pushing.

## Try a 30-second preview

1. Set minutes to 0 and seconds to 30. Start. The six-second warm-up leads into work, recovery and a six-second cool-down. The clock shows the current interval and the line below shows the entire session.
2. Pause, resume and reset. The selected illustrated instructor walks in place throughout every active phase. Read the movement cue for the actual exercise. Reduced-motion mode starts with movement off. The Walking animation checkbox overrides that preference. Optional speech uses the device's English voices and can sound the same for multiple instructors.
3. Use Christian / Amapiano for the three Christian mixes. Choose Non-Christian / Amapiano for the three Dance mixes. Select Load selected music, then play in the embed. Only the video IDs are used, so no radio queue is added. An external YouTube link is provided if playback is restricted. The authorized selection for Christian mix 2 is zJMn5798j2M. The other genres remain available for future curation. Edit assets/js/wellness-tracks.js to update the Amapiano IDs in both views.
4. Try Studio original or the Strength for Today shortcut to load the 112 BPM instrumental loop. Music controls are independent of workout controls. Stop music or turn Music off to silence playback. No third-party player loads until you request it.
5. Visit /wellness/music/ for the two-minute follow-along video. It has on-screen KJV passages and rhythmic English cues. The original instrumental is synthesized without samples or vocals. The Studio's separate browser coaching is timed to workout intervals.
6. For sessions up to ten minutes each warm-up and cool-down uses one fifth of the session rounded down to a whole second. For longer sessions each is two minutes. The last partial round is proportional. Durations below five seconds are for timer tests and omit the warm-up and cool-down.

The standalone HTML preview is a separate download for trying the Studio in a browser. It has the illustrated coaches and embedded instrumental. It omits site navigation. YouTube embeds may require an HTTP server. Keep the preview outside your repository.

## Checks

Timer logic, track mapping, state transitions, animation frames, archive integrity, and media decoding were checked locally. A full Jekyll build, live browser controls, device voices, and YouTube embedding were not verified. No changes were pushed or published.
