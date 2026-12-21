---
layout: page
title: Wellness
permalink: /wellness/
hr_theme: wellness
hr_header_title: "Wellness"
hr_header_description: "Faith, nutrition, fitness and healthy aging."
---

<link rel="stylesheet" href="{{ '/assets/css/wellness.css' | relative_url }}">

**Faith • Nutrition • Fitness • Healthy Aging**

Learn it. Live it. Document it. Share it.

> Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God. — 1 Corinthians 10:31 (KJV)

<div class="prep-grid">
{% assign sections = 'Fitness Studio|fitness, Recipe Center|recipes, Health Education|education' | split: ', ' %}
{% for section in sections %}{% assign parts = section | split: '|' %}
<section class="prep-card"><h2>{{ parts[0] }}</h2>{% if parts[1] == 'fitness' %}<p>Guided workouts, floor and rebounder demos, and Praise &amp; Power videos.</p>{% endif %}<div class="prep-actions"><a class="prep-button" href="{{ '/wellness/' | append: parts[1] | append: '/' | relative_url }}">Open {{ parts[0] }} →</a></div></section>
{% endfor %}
</div>

Independent educational resource. Exercise and nutrition information is not individualized medical care. No personal laboratory results are published here.
