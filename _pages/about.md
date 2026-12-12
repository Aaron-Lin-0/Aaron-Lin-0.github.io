---
layout: engineering
permalink: /
title: "Hi, I'm Aaron."
home_page: true
description: "Mechanical engineering junior seeking Summer 2027 internships. Explore rocket nozzle design, robotics, aerodynamic analysis, and experimental work."
author_profile: false
redirect_from:
  - /about/
  - /about.html
---

<section class="introduction" id="about">
  <div>
    <h1>I’m Aaron, a mechanical engineering student at <a href="https://www.bu.edu/eng/academics/departments-and-divisions/mechanical-engineering/">Boston University</a>.</h1>
    <p>I’m looking for a summer 2027 internship in mechanical design, aerospace, or product development.</p>
  </div>
  <div class="intro-links">
    <a href="mailto:{{ site.author.email }}">{{ site.author.email }}</a>
    <a href="{{ '/files/Aaron_Lin_resume_2026.pdf' | relative_url }}">Résumé (PDF)</a>
    <a href="{{ '/files/Aaron_Lin_engineering_portfolio.pdf' | relative_url }}">Engineering brief (PDF)</a>
  </div>
</section>

<section aria-labelledby="selected-projects-title" class="builds">
  <h2 id="selected-projects-title" class="visually-hidden">Selected projects</h2>
  <div class="build-pair">
    <article>
      <a href="{{ '/projects/me360-speed-control/' | relative_url }}">
        <img src="{{ '/images/projects/me360/speed-control-cart-side-view.jpg' | relative_url }}" width="1600" height="1200" alt="Side view of our plywood cart and its red printed wheels" fetchpriority="high">
        <h3>Motor speed control cart</h3>
      </a>
      <p>I designed the chassis. The tricky part was getting the cart to brake and reverse without tipping the 12-inch bar resting on it.</p>
    </article>
    <article>
      <a href="{{ '/projects/me358-gearbox/' | relative_url }}">
        <img src="{{ '/images/projects/me358-gearbox/assembled-gearbox.jpg' | relative_url }}" width="1129" height="1110" alt="Our bench-mounted gearbox with line wound on the output spool">
        <h3>Motor-driven lifting gearbox</h3>
      </a>
      <p>I modeled the gearbox and machined both shafts. We designed for 7 kg and lifted a 6.35 kg jug on the bench.</p>
    </article>
  </div>
  <div class="more-work">
    <a href="{{ '/projects/rocket-nozzle/' | relative_url }}">Rocket nozzle drawings and static fire</a>
    <a href="{{ '/projects/' | relative_url }}">All projects</a>
  </div>
</section>

<section class="home-section home-section--in-progress" aria-labelledby="in-progress-title" markdown="1">
<div class="home-section-heading">
  <h2 id="in-progress-title">In progress</h2>
  <a href="{{ '/projects/#in-progress' | relative_url }}">View current work</a>
</div>

{% include project-cards.html status="In progress" split_links=true %}
</section>

<section class="home-section" aria-labelledby="recent-experience-title">
  <div class="home-section-heading">
    <h2 id="recent-experience-title">Recent experience</h2>
    <a href="{{ '/cv/' | relative_url }}">View full experience</a>
  </div>
  <p>At Boston University, I concentrate in aerospace and minor in Materials Science &amp; Engineering. I expect to graduate in May 2028.</p>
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

[{{ site.author.email }}](mailto:{{ site.author.email }}) · [LinkedIn](https://www.linkedin.com/in/{{ site.author.linkedin }}/) · [Résumé (PDF)]({{ '/files/Aaron_Lin_resume_2026.pdf' | relative_url }})
</section>
