---
layout: page
title: Workout videos
permalink: /wellness/music/
hr_theme: wellness
nav_exclude: true
hr_header_title: "Workout Videos"
hr_header_description: "Explore movement, music and workout resources."
---
<a id="video-home" href="{{ '/wellness/fitness/' | relative_url }}#videos">Open Praise &amp; Power in the Fitness Studio</a>
<script>
const studio = new URL(document.getElementById('video-home').href);
studio.search = location.search;
studio.hash = 'videos';
location.replace(studio.href);
</script>
