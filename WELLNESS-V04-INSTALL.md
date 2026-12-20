# Herbal Rancher Wellness v0.4 • Movement library

## Installation

This incremental release goes over v0.3. Back up or commit your local work. Extract at the repository root beside _config.yml, merging the assets and wellness directories. No changes are needed in _site or in your other portfolio sections. Keep the installation note outside the public site if you prefer.

Replaces wellness/fitness/index.html, wellness/music/index.markdown, assets/css/wellness.css, assets/js/wellness.js and assets/js/wellness-walk.js. Adds assets/js/praise-videos.js. Your existing music catalog, audio, video and shared navigation stay in place.

Restart with `bundle exec jekyll serve`. Visit http://localhost:4000/wellness/fitness/ and hard refresh with Ctrl+F5. The separate downloadable HTML is a local Studio preview with the instrumental embedded. Keep it outside the repository. Embedded YouTube players may require a web server.

## Try the Studio

1. Open Movement library and select a movement. Press Play demo. Previous and Next change the pose and stop the demo. Use Half speed under Animation speed to slow playback. Use Back to workout to return.
2. For a quick test, set Full body, 0 minutes, 30 seconds. Start with the moderate setting. After six seconds of walking, the coach demonstrates squats for 12 seconds, followed by six seconds of recovery and six seconds of cool-down. These short times are for testing controls.
3. The default coach demonstrates each exercise. Choose Always walk to restore the walking animation. Rebounding shows the mat and uses a gentle bounce between work intervals in demonstration mode. The motion checkbox controls guided sessions. A reduced-motion preference starts with static poses. Manually playing a demo is always possible.
4. Pause a workout, open Movement library and preview the current or upcoming exercise. Resume stops the practice loop. Music plays independently. English voice choices depend on your browser and device.
5. Illustrated movements are simplified and have not been professionally reviewed. Follow the written cues at a comfortable pace.

## Praise & Power

Move with Joy is a separate MP4 for review. It reuses the original Strength for Today instrumental. No upload has been made. Once a video is published, put the 11-character YouTube ID into the matching empty id in assets/js/praise-videos.js. Use the value after watch?v= or after youtu.be/ without the other parameters. Only entries with a valid ID appear. The existing Amapiano playlists and local Strength for Today video remain unchanged.

## Checks

Node simulations covered all six routines, duration changes, pause, resume, reset, the six supplied YouTube IDs, original audio selection, and all 108 instructor and exercise combinations. Animation frames were rendered with Canvas. The standalone preview, script syntax, video decoding and ZIP integrity were checked. Live browser playback, voice output, YouTube permissions and Jekyll rendering remain unverified.
