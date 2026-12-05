---
layout: default
title: 每周进展
permalink: /weekly/
---

每周一更新。每期用大白话讲清楚这一周和乳头状肾癌有关的新论文、新试验、新消息。

<ul class="post-list">
{% for post in site.posts %}
  <li><span class="date">{{ post.date | date: "%Y-%m-%d" }}</span><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
