---
layout: engineering
permalink: /
title: "Mechanical engineering portfolio"
home_page: true
description: "Mechanical engineering junior seeking Summer 2027 internships. Explore rocket nozzle design, robotics, aerodynamic analysis, and experimental work."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section id="about" class="opening">
  <div class="identity">
    <div class="availability">Seeking a Summer 2027 internship</div>
    <h1>Aaron Lin</h1>
    <p class="degree">Mechanical Engineering <span>at Boston University</span></p>
    <p class="bio">I design, build, and test mechanical systems. My recent work includes a joystick-controlled gantry and a gearbox for lifting heavy loads.</p>
    <div class="quick">
      <a class="resume" href="{{ '/files/Aaron_Lin_resume_2026.pdf' | relative_url }}">Resume <span aria-hidden="true">↓</span></a>
      <a href="mailto:{{ site.author.email }}">Email me</a>
      <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/">LinkedIn</a>
    </div>
  </div>
  {% case site.portfolio_concept %}
  {% when 'draft' %}
  <figure class="plate">
    <a href="{{ '/projects/rocket-nozzle/' | relative_url }}">
      <span class="plate-id">FIG. 01 &nbsp; / &nbsp; EXPLODED VIEW</span>
      <img src="{{ '/images/projects/nozzle/exploded.jpg' | relative_url }}" width="1000" height="445" fetchpriority="high" alt="Exploded CAD view of the nozzle and adapter assembly">
      <span class="plate-name">Rocket nozzle assembly <b aria-hidden="true">↗</b></span>
    </a>
  </figure>
  {% when 'workshop' %}
  <img class="cover" src="{{ '/images/projects/me360/belt-drive.jpg' | relative_url }}" width="1600" height="1200" fetchpriority="high" alt="Printed motor mount and timing belt on the fishing game gantry">
  <a class="credit" href="{{ '/projects/me360/' | relative_url }}">Cartesian fishing game &nbsp; ↗</a>
  {% else %}
  <img class="portrait" src="{{ '/images/profile-headshot.jpg' | relative_url }}" width="600" height="600" fetchpriority="high" alt="Aaron Lin">
  {% endcase %}
</section>

<section class="work" aria-labelledby="selected-projects-title">
  <div class="row-title">
    <h2 id="selected-projects-title">Selected projects</h2>
    <a href="{{ '/projects/' | relative_url }}">All projects &nbsp; →</a>
  </div>
  <div class="showcase">
    {% assign picks = "argo-fairing,me360-speed-control,me358-gearbox,me360" | split: "," %}
    {% for pick in picks %}
      {% assign path = '/projects/' | append: pick | append: '/' %}
      {% assign item = site.projects | where: "url", path | first %}
      <a class="specimen" href="{{ item.url | relative_url }}">
        <div class="thumbnail">
          {% if pick == "me360-speed-control" %}
            <img src="{{ '/images/projects/me360/speed-control-cart-side-view.jpg' | relative_url }}" alt="Red wheels and laser-cut chassis of the cart" width="1600" height="1200">
          {% else %}
            <img src="{{ item.card_image | relative_url }}" alt="{{ item.card_alt }}" width="{{ item.card_image_width }}" height="{{ item.card_image_height }}">
          {% endif %}
        </div>
        <span class="discipline">{{ item.card_category }}{% if item.status == "In progress" %} · In progress{% endif %}</span>
        <h3>{{ item.card_title }}</h3>
        <p>{{ item.excerpt }}</p>
      </a>
    {% endfor %}
  </div>
</section>

<section class="background">
  <p>I'm a mechanical engineering junior at Boston University, concentrating in aerospace and minoring in Materials Science &amp; Engineering. I expect to graduate in May 2028.</p>
  <a href="{{ '/files/Aaron_Lin_engineering_portfolio.pdf' | relative_url }}">Engineering brief (5-page PDF)</a>
</section>

<section class="home-section" aria-labelledby="recent-experience-title">
  <div class="home-section-heading">
    <h2 id="recent-experience-title">Recent experience</h2>
    <a href="{{ '/cv/' | relative_url }}">View full experience</a>
  </div>
  <div class="home-experience-grid">
    <article>
      <p class="home-experience-meta">September 2024–present · Boston, MA</p>
      <h3>Project Engineer · <a class="org-link" href="https://burpg.org/">BU Rocket Propulsion Group</a></h3>
      <p>I'm comparing fairing shapes for ARGO's external plumbing using ANSYS Fluent and OpenRocket. I also designed and resin-printed a rocket nozzle and helped integrate it for a team static fire.</p>
    </article>
    <article>
      <p class="home-experience-meta">February–June 2026 · Sydney, Australia</p>
      <h3>Mechanical Engineering Intern · <a class="org-link" href="https://www.culturon.com.au/">Culturon</a></h3>
      <p>I ran optical emission spectroscopy experiments, built a Python workflow to identify candidate emission lines, and benchmarked a plasma chamber against a reference chamber.</p>
    </article>
  </div>
</section>

<section class="home-section" id="skills" aria-labelledby="skills-title" markdown="1">
## Technical skills
{: #skills-title }

{% include skills-list.html %}
</section>

<section class="home-section contact-panel" id="contact" aria-labelledby="contact-title" markdown="1">
## Get in touch
{: #contact-title }

If you're hiring for Summer 2027, I'd be glad to talk about design, prototyping, or test work.

[{{ site.author.email }}](mailto:{{ site.author.email }}) · [LinkedIn](https://www.linkedin.com/in/{{ site.author.linkedin }}/) · [Resume (PDF)]({{ '/files/Aaron_Lin_resume_2026.pdf' | relative_url }})
</section>
