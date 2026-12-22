---
layout: page
permalink: /publications/
title: Publications
description: Publications in reversed chronological order.
nav: true
nav_order: 1
---

<!-- _pages/publications.md -->
<div class="publications">

{% bibliography -f {{ site.scholar.bibliography }} %}

</div>

{% if site.enable_medium_zoom %}

<script defer src="{{ '/assets/js/publication-zoom.js' | relative_url | bust_file_cache }}"></script>

{% endif %}
