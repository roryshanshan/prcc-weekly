---
layout: default
title: 乳头状肾癌周报
hide_title: true
---

# 乳头状肾癌周报

**用大白话讲乳头状肾细胞癌（简称“乳头状肾癌”，英文 pRCC）。** 每周查一遍公开的医学文献和临床试验登记网站，把对病友有用的新进展翻译成看得懂的中文。

<div class="box">
<p><strong>这个网站适合谁看？</strong>被诊断为乳头状肾癌的病友和家属，想知道“这是什么病、能怎么治、最近有什么新药新试验”。</p>
<p><strong>这个网站不能做什么？</strong>不能替代医生。每个人的病情不一样，看到的任何信息都请带去和主治医生讨论。</p>
</div>

## 从这里开始

<div class="cards">
  <a class="card" href="{{ '/basics/' | relative_url }}"><strong>科普：这是什么病</strong>名字怎么来的、和常见的透明细胞肾癌有什么不同、为什么要做基因检测。</a>
  <a class="card" href="{{ '/history/' | relative_url }}"><strong>研究历史</strong>从 1976 年第一项系统研究到 2026 年的最新试验，按时间线讲清楚科学家弄清了什么、哪些药成功了、哪些失败了。</a>
  <a class="card" href="{{ '/treatment/' | relative_url }}"><strong>治疗</strong>早期手术和复查、晚期一线和二线用药（含试验数据、国内获批和医保情况）、放疗、副作用居家处理、药物相互作用、海外药合法途径。</a>
  <a class="card" href="{{ '/guide/' | relative_url }}"><strong>就医指南</strong>确诊后先做什么：挂什么科、病理会诊、基因检测、多学科会诊、医保和异地就医、看病带什么。</a>
  <a class="card" href="{{ '/faq/' | relative_url }}"><strong>常见问题</strong>26 个病友和家属常问的问题：能活多久、会不会遗传、能不能运动打疫苗、试验要不要花钱。</a>
  <a class="card" href="{{ '/glossary/' | relative_url }}"><strong>名词解释</strong>病理报告、病历和论文里的专业词，用大白话解释。</a>
  <a class="card" href="{{ '/trials/' | relative_url }}"><strong>临床试验</strong>国内外正在招募、可能接受乳头状肾癌病友的试验。</a>
  <a class="card" href="{{ '/videos/' | relative_url }}"><strong>科普视频</strong>国外专家给病人讲解的视频，配中文字幕和可点击的中文全文（打不开 YouTube 也能读）。</a>
  <a class="card" href="{{ '/papers/' | relative_url }}"><strong>论文速递</strong>每周新发表的论文和会议摘要，标好证据强弱，用大白话解释。</a>
  <a class="card" href="{{ '/classics/' | relative_url }}"><strong>经典论文</strong>36 篇打基础的研究：从发现 MET、FH 基因到 PAPMET 等关键试验，逐篇讲清楚发现了什么、对病友意味着什么。</a>
  <a class="card" href="{{ '/guidelines/' | relative_url }}"><strong>指南怎么说</strong>NCCN、ESMO（含亚洲版）、EAU 和国内共识对乳头状肾癌的推荐，放在一张表里对比。</a>
  <a class="card" href="{{ '/weekly/' | relative_url }}"><strong>每周进展</strong>每周一更新，一期讲清楚这周有什么新消息。</a>
</div>

## 最新一期周报

<ul class="post-list">
{% for post in site.posts limit:5 %}
  <li><span class="date">{{ post.date | date: "%Y-%m-%d" }}</span><a href="{{ post.url | relative_url }}">{{ post.title }}</a></li>
{% endfor %}
</ul>
