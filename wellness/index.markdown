---
layout: page
title: Wellness
permalink: /wellness/
hr_theme: wellness
hr_header_title: "Health & Wellness"
hr_header_description: "Nourish Your Body. Strengthen Your Heart. Renew Your Mind."
---
{% include wellness-nav.html %}
<div class="hr-foundation" markdown="0">
<p>Explore practical tools for health, nutrition, fitness and lifelong learning. No account is needed.</p>
<div class="hf-grid hf-home">
{% assign sections = 'My Health|health|Track measurements and laboratory trends privately.,Fitness Studio|fitness|Guided workouts and Praise & Power music.,Nutrition Center|nutrition|Record food and meals and calculate nutrient totals.,Recipe Center|recipes|Explore practical recipes and ingredient ideas.,Fasting Education|fasting|Explore the evidence and record eating times without fasting targets.,Health Education|education|Learn about movement and informed health habits.,Coach Design Studio|coaches|Review the direction for realistic original instructor models.' | split: ',' %}
{% for section in sections %}{% assign parts = section | split: '|' %}
<article class="hf-card"><h2>{{ parts[0] }}</h2><p>{{ parts[2] }}</p><a class="hf-button" href="{{ '/wellness/' | append: parts[1] | append: '/' | relative_url }}">Open {{ parts[0] }}</a></article>
{% endfor %}
</div>
<blockquote>Whether therefore ye eat, or drink, or whatsoever ye do, do all to the glory of God. — 1 Corinthians 10:31 (KJV)</blockquote>
<p><a href="{{ '/privacy/' | relative_url }}">Privacy &amp; Safety</a> · Educational tools, not medical diagnosis or treatment.</p>
</div>
