# Herbal Rancher Wellness v0.6

## Update your v0.5 repository

Back up local edits, then merge the assets and wellness folders into your existing Jekyll repository beside _config.yml. Keep this note and the separate HTML preview outside the repository. This incremental release needs the existing v0.5 workout videos, captions, original audio and instructor files. Your YouTube catalog files are preserved.

Run `bundle exec jekyll serve`. Open http://localhost:4000/wellness/fitness/#music and hard-refresh with Ctrl+F5 if older controls appear. Existing /wellness/music/ bookmarks lead to the unified player.

## Try the player

1. Choose Workout music. Select Praise & Power, pick a video and press Load selected. Use the player’s Play button. Starting video playback pauses a running guided session. Resuming a session pauses the video. Rejoice & Rebound includes English captions.
2. Choose Walking & running beats. Select Light walk (90 BPM), Moderate walk (110 BPM), Fast walk (130 BPM) or Running (160 BPM). Load your selection and press Play. Each original 128-beat instrumental loops until paused, stopped or changed. The dots mark the beats and respect reduced-motion preferences.
3. Choose Studio instrumentals for the two previous 112 BPM audio tracks. Christian Amapiano and Amapiano Dance each contain your three selected YouTube mixes. YouTube needs an internet connection and permission to embed each video.
4. Switching collections or tracks stops the previous player. Music on is an overall enable switch. Stop unloads the current selection. Audio and YouTube mixes play independently of the workout timer. Tempo is a music preference and does not adjust animation speed, video timing or workout intensity.
5. The standalone preview includes compressed copies of the local videos. Download and open the HTML in a browser. YouTube embeds may require the hosted Jekyll page.

## Checks

JavaScript simulations covered player switching, stopping, video and timer handoff, caption selection, both original instrumentals, the beat controls, movement previews and the workout timer. The local media paths, audio files, script syntax and archive were checked. A full Jekyll build, live browser playback, device voices and external YouTube embedding were not verified.
