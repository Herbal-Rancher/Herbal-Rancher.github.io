---
layout: page
title: "Network+"
permalink: /network-portfolio/
hr_theme: network
hr_header_title: "Network+ Portfolio"
hr_header_description: "Build networking knowledge through coursework, labs and technical reflection."
---

Welcome to my Network+ portfolio page! This is where I document my learning, hands-on labs, and technical labs as I progress through my IT coursework.

## Purpose

This portfolio is designed to:

- Demonstrate technical skill development  
- Document real-world problem-solving  
- Provide structured, repeatable workflows  
- Support academic and professional growth  

This project is part of my lifelong learning portfolio. My goal is to document my study process, share what I learn, and create resources that may help others on similar paths.
To learn more about my background, learning philosophy, use of AI tools, and creative projects, visit my [About the Portfolio](/about/) page.

---
---
---

## Certification Study Centers

* **[Network+ Certification Study Center](/network-portfolio/network-plus/)** — Objective review and interactive practice.
* **[Security+ Certification Study Center - TBD](/security-portfolio/security-plus/)** — Objective review and interactive practice.

## Learning Structure

This portfolio supports both conceptual learning and practical application by providing a structured framework to document, organize, review, and demonstrate networking technologies and related technical skills.

The portfolio is organized into three primary sections that connect theory, visualization, hands-on practice, troubleshooting, and technical reflection into a progressive learning system.

* **[FORMATIVE MODULES](/network-portfolio/formative-modules/)** — Coursework, learning activities, and competency-based exercises completed throughout my studies.
* **[VIDEO WALKTHROUGHS](/network-portfolio/videos/)** — Narration-free demonstrations of labs, Packet Tracer activities, troubleshooting exercises, and technical projects.
* **[STUDY DIAGRAMS](/network-portfolio/study-diagrams/)** — AI-assisted visual resources that simplify networking concepts, protocols, architectures, and troubleshooting workflows.
* **[NETWORK TROUBLESHOOTING CHECKLIST](/network-portfolio/network-troubleshooting-checklist/)** - Interactive IT Network Technician Troubleshooting checklist to easily and effectively troubleshoot any network problems.
- [**NETWORK+ CERTIFICATION STUDY CENTER**](/network-portfolio/network-plus/) — Comprehensive certification study guides, exam objective reviews, interactive learning resources, and structured learning paths.
- [**TEST READINESS LAB**](/test-readiness-lab/) — Interactive certification and career examination preparation, featuring Network+, SF 1041 Networks Specialty, scenario-based questions, and mastery tracking.

---
---
---
<div style="height: 3px; background: #f4b400; margin: 30px 0;"></div>

## Network+ Learning Journey

My [Network+ portfolio](/network-portfolio/) remains a separate learning journey. Its [Network+ Certification Study Center](/network-portfolio/network-plus/) includes foundational networking topics that support my network administration studies.

This section organizes my hands-on CompTIA Network+ studies into topic areas and skill paths. Labs include TestOut exercises, Cisco networking concepts, troubleshooting scenarios, security analysis, packet captures, remote administration, and technical documentation.

**Learn. Practice. Test. Retest. Master.**

---
---
---

{% assign posts = site.posts %}
{% assign category_order = "networking-fundamentals|infrastructure|security|systems-administration|technical-communication" | split: "|" %}


{% for category_key in category_order %}
{% assign category_posts = posts | where: "category", category_key %}

{% if category_posts.size > 0 %}
{% assign category_display = category_posts | map: "category_display" | compact | first %}



<h1 style="border-bottom: 3px solid #ddd; padding-bottom: .35rem; margin-top: 2.5rem;">
  {{ category_display | default: category_key }}
</h1>

<p><strong>Deliverables Completed:</strong> {{ category_posts.size }}</p>

{% assign subcategory_keys = category_posts | map: "subcategory" | uniq | compact %}

{% for subcategory_key in subcategory_keys %}
{% assign subcategory_posts = category_posts | where: "subcategory", subcategory_key %}
{% assign subcategory_display = subcategory_posts | map: "subcategory_display" | compact | first %}


<div style="margin-left: 1.75rem; margin-top: 1.5rem; padding-left: 1rem; border-left: 3px solid #e5e5e5;">

<h2 style="margin-bottom: .25rem;">
  {{ subcategory_display | default: subcategory_key }}: </h2><strong>{{ subcategory_posts.size }}</strong> Deliverables Completed

<ul>
{% for post in subcategory_posts %}
  <li>
    ✓ <a href="{{ post.url | relative_url }}">
      {% if post.lesson_id %}
        {{ post.lesson_id }} {{post.content_type_display }}: {{ post.lab_title }}
      {% else %}
        {{ post.title }}
      {% endif %}
    </a>
  </li>
{% endfor %}
</ul>

{% assign all_topics = "" | split: "" %}

{% for post in subcategory_posts %}
{% if post.topics %}
{% assign all_topics = all_topics | concat: post.topics %}
{% endif %}
{% endfor %}

{% assign unique_topics = all_topics | uniq | sort %}

{% if unique_topics.size > 0 %}

<!--
more<p><strong>Skills Practiced:</strong> [
{% for topic in unique_topics %}
  {{ topic | replace: "-", " " | capitalize }},
{% endfor %}
] </p>
-->
{% endif %}

{% assign all_tools = "" | split: "" %}

{% for post in subcategory_posts %}
{% if post.tools %}
{% assign all_tools = all_tools | concat: post.tools %}
{% endif %}
{% endfor %}

{% assign unique_tools = all_tools | uniq | sort %}

{% if unique_tools.size > 0 %}

<!--
<p><strong>Tools Used:</strong> [
{% for tool in unique_tools %}
  {{ tool | replace: "-", " " }},
{% endfor %}
]</p>
{% endif %}
-->
</div>

{% endfor %}

{% endif %}
{% endfor %}

---
---
---

## 🔗 Navigation

* [Home](/)
* **[NETWORK+ PORTFOLIO](/network-portfolio/)**
  * [Formative Modules](/network-portfolio/formative-modules/)
  * [Videos](/network-portfolio/videos/)
  * [Study Diagrams](/network-portfolio/study-diagrams/)
  * [Network Test Readiness Lab](/network-portfolio/network-test-readiness-lab/)
  * [Network Troubleshooting Checklist](/network-portfolio/network-troubleshooting-checklist/)
* [Security+ Portfolio](/security-portfolio/)
  * [Formative Modules](/security-portfolio/formative-modules/)
  * [Videos](/security-portfolio/videos/)
  * [Study Diagrams](/security-portfolio/study-diagrams/)
  * [Security Test Readiness Lab](/security-portfolio/security-test-readiness-lab/)
  * [Security Troubleshooting Checklist](/security-portfolio/security-troubleshooting-checklist/)
* [Trading+](/trading/)
* [Bible Study](/bible-study/)
* [About the Portfolio](/about/)

---
---
---
