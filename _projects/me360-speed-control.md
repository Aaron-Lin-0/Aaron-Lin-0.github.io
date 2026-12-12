---
layout: engineering
collection: projects
author_profile: false
share: false
title: Motor speed control cart
permalink: /projects/me360-speed-control/
kicker: Electromechanical design · Completed build
context: Boston University · ME360 · Fall 2026
summary: >-
  I designed the chassis in SolidWorks for a cart carrying a freestanding 12-inch aluminum bar.
  The challenge was to brake, reverse and stop without tipping the bar.
  <span class="test-links"><a href="#run-footage-and-class-trials">Watch the 10 ft practice run</a> <a href="#requirements-and-verification">Requirements</a></span>
feature_order: -2
sort_date: "2026-12-09"
card_title: Motor speed control cart
card_category: Electromechanical design
status: Completed
project_group: engineering
excerpt: I designed the chassis in SolidWorks for a cart that had to carry an upright bar supported only at its base.
result: Our team completed 6 ft and 10 ft one-way classroom trials, returning to the start with the bar upright.
tldr_role: Cart CAD and team prototyping
tldr_contribution: I modeled the platform, axle mounts and drivetrain layout. Vivian designed the 3D-printed wheels. Jinyu wrote the Arduino controller code. We built and tested the cart together.
tools: SolidWorks · Arduino · Laser cutting · Encoder feedback
card_image: /images/projects/me360/speed-control-loaded-cart.jpg
card_alt: Four-wheel cart with the bar upright on its baseplate and the controller beside it
card_image_width: 1440
card_image_height: 1056
hero_image: /images/projects/me360/speed-control-loaded-cart.jpg
hero_alt: Overhead close-up of the cart showing the bar upright on the baseplate, red wheels, controller, and wiring
hero_width: 1440
hero_height: 1056
hero_caption: The cart at the end of the 10 ft practice run, with the bar upright on the baseplate.
---

## Run footage and class trials

The recordings below show practice runs. In class, we drove separate 6 ft and 10 ft out-and-back trials. The bar was upright at both final stops.

The programmed 10 ft out-and-back cycle takes 14.1 s. In the practice video, the cart takes about 14 s from first motion to final stop.

We also completed 5 ft and 7 ft practice runs with the bar upright.

{% capture lead_caption %}10 ft practice run, out and back · Silent. <a href="{{ '/files/me360-speed-control-10ft-720p.mp4' | relative_url }}" download>Download the 10 ft practice run (720p)</a>.{% endcapture %}
<div class="video-grid video-grid--single" data-video-quality-grid>
  {% include project-video-quality.html stem="me360-speed-control-10ft" poster="/images/projects/me360/speed-control-10ft-poster.jpg" aria="10 ft one-way practice run, out and back" caption=lead_caption %}
</div>

<details>
  <summary>Watch the other practice recordings</summary>
  <div class="video-grid" data-video-quality-grid>
    {% assign distances = '5,7' | split: ',' %}
    {% for distance in distances %}
      {% assign stem = 'me360-speed-control-' | append: distance | append: 'ft' %}
      {% assign poster = '/images/projects/me360/speed-control-' | append: distance | append: 'ft-poster.jpg' %}
      {% capture practice_caption %}{{ distance }} ft one-way practice run · <a href="{{ '/files/' | append: stem | append: '-720p.mp4' | relative_url }}" download>Download the {{ distance }} ft practice run (720p)</a>{% endcapture %}
      {% capture practice_label %}{{ distance }} ft one-way practice run{% endcapture %}
      {% include project-video-quality.html stem=stem poster=poster distance=distance aria=practice_label caption=practice_caption %}
    {% endfor %}
    {% capture alternate_caption %}Alternate practice recording · 0:14 · Silent. <a href="{{ '/files/me360-speed-control-out-and-back-720p.mp4' | relative_url }}" download>Download the alternate recording (720p)</a>.{% endcapture %}
    {% include project-video-quality.html stem="me360-speed-control-out-and-back" poster="/images/projects/me360/speed-control-out-and-back-poster.jpg" width=720 height=1280 figure_class="video-portrait" aria="Alternate practice recording" download="alternate practice recording" caption=alternate_caption %}
  </div>
</details>

## Requirements and evidence
{: #requirements-and-verification }

<p class="project-table-hint" aria-hidden="true">Swipe to view all columns</p>
<div class="project-table-region" role="region" aria-label="Cart requirements and evidence" tabindex="0" markdown="1">

| Assignment requirement | Design and evidence |
| --- | --- |
| Carry the bar supported only at its base, with no glue, fasteners, or side supports | The bar rests directly on the baseplate and stays upright through reversal and return in the practice footage. |
| Complete the mandatory 10 ft and assigned 5–10 ft trials from rest and back to rest | The team completed 10 ft and 6 ft one-way runs in class and observed the bar upright at the final stop. |
| Estimate the tipping limit | The bar’s 1:12 width-to-height ratio gives a theoretical limit of 2.68 ft/s². |
| Use a wheeled rotary model, size the wheels, and find the fastest stable profile for 10 ft out and 10 ft back | At 240 rpm, a wheel 4.94 inches in diameter would reach the ideal profile’s peak speed. We used 4.0-inch wheels, and our Arduino sketch uses 3.987 inches as the effective rolling diameter. |
| Implement proportional speed feedback and refine the physical cart | The Arduino sketch we used applies encoder feedback and proportional speed correction with feed-forward. The team reduced commanded acceleration during testing. |

</div>

## Design and build

I modeled the platform, axle mounts, axles, motor, and component layout as a SolidWorks assembly. The laser-cut platform carries the drivetrain and electronics and provides the flat surface for the upright bar.

<div class="project-photo-pair">
{% include project-figure.html src="/images/projects/me360/speed-control-cart-cad-isometric.png" alt="SolidWorks isometric view of the cart with the bar upright on the baseplate" width="680" height="510" caption="SolidWorks assembly with the bar in place." %}
{% include project-figure.html src="/images/projects/me360/speed-control-cart-cad-underside.png" alt="SolidWorks bottom view showing the four axle mounts and the motor and axle pulleys" width="900" height="675" caption="Underside showing the axle mounts and timing pulleys." %}
</div>

<div class="project-photo-pair">
{% include project-figure.html src="/images/projects/me360/speed-control-cart-side-view.jpg" alt="Side view of the red printed wheels, laser-cut baseplate, driver heatsink, and encoder wiring" width="1600" height="1200" caption="The red printed wheels sit on either side of the plywood baseplate." %}
{% include project-figure.html src="/images/projects/me360/speed-control-cart-overhead-view.jpg" alt="Overhead view with the upright bar removed, showing the laser-cut platform, Arduino Uno, motor driver, wiring, and four red wheels" width="1600" height="1200" caption="With the bar removed, the Arduino Uno, motor driver and wiring are visible on the baseplate." %}
</div>

We laser-cut the plywood baseplate. During a December 8 tuning run, the bar fell near a tape marker. The printed wheels were not round, and the uneven floor also made it harder to keep the bar upright. We reduced the maximum commanded acceleration and retested.

<div class="video-grid">
  <figure>
    <video controls loading="lazy" width="960" height="540" preload="none" playsinline aria-label="Laser cutting the cart baseplate" poster="{{ '/images/projects/me360/speed-control-laser-cutting-poster.jpg' | relative_url }}">
      <source src="{{ '/files/me360-speed-control-laser-cutting.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/files/me360-speed-control-laser-cutting.mp4' | relative_url }}" download>Download the fabrication clip</a>.
    </video>
    <figcaption>Laser cutting the baseplate · Silent. <a href="{{ '/files/me360-speed-control-laser-cutting.mp4' | relative_url }}" download>Download the fabrication clip</a>.</figcaption>
  </figure>
  <figure>
    <video controls loading="lazy" width="960" height="540" preload="none" playsinline aria-label="Tuning run in which the bar falls" poster="{{ '/images/projects/me360/speed-control-tuning-tip-poster.jpg' | relative_url }}">
      <source src="{{ '/files/me360-speed-control-tuning-tip.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/files/me360-speed-control-tuning-tip.mp4' | relative_url }}" download>Download the tuning clip</a>.
    </video>
    <figcaption>December 8 tuning run · Silent. The bar falls near a tape marker. <a href="{{ '/files/me360-speed-control-tuning-tip.mp4' | relative_url }}" download>Download the tuning clip</a>.</figcaption>
  </figure>
</div>

## Motion study and control

At the point of tipping, gravity and the apparent horizontal load produce equal moments about an edge of the bar’s base. For a uniform rigid bar on a level platform, assuming no sliding, the limiting acceleration is gravity times the base width divided by the height. The bar’s nominal width-to-height ratio of 1:12 gives **2.68 ft/s²**. The same idealized limit applies when braking, with the opposite edge acting as the pivot.

The rotary study uses the Arduino velocity profile for the 10 ft round trip. I rendered the clip from the solved SolidWorks positions and centered the track for display.

<div class="video-grid video-grid--single">
<figure>
  <video controls loading="lazy" width="1920" height="1080" preload="none" playsinline aria-label="CAD animation of the cart traveling 10 feet out and back with the bar upright" poster="{{ '/images/projects/me360/speed-control-study-2-poster.jpg' | relative_url }}">
    <source src="{{ '/files/me360-cart-motion-study-2-1080p60.mp4' | relative_url }}" type="video/mp4">
    <a href="{{ '/files/me360-cart-motion-study-2-1080p60.mp4' | relative_url }}">Download the CAD animation of the rotary study</a>.
  </video>
  <figcaption>Motion Study 2 · CAD animation · 0:14 · Silent. <a href="{{ '/files/me360-cart-motion-study-2-1080p60.mp4' | relative_url }}">Download the model clip</a>.</figcaption>
</figure>
</div>

The Arduino sketch we used plans each leg from rest to rest. With its 10 ft setting, it calls for **0.94 ft/s² outbound**, **0.80 ft/s² on the return**, and a **0.5 s pause** before reversing. The gentler return and pause give the bar time to settle. The full profile takes **14.1 s**.

{% include project-figure.html src="/images/projects/me360/speed-control-planned-velocity.png" alt="Planned signed velocity over time, peaking at 3.06 feet per second outbound and 2.82 feet per second in reverse, with a half-second pause at the far end" width="1440" height="750" caption="Planned velocity for 10 ft each way, calculated from the sketch we used." %}

The Arduino reads the encoder every 40 ms. A position correction adjusts the reference speed, and a rate limiter caps how quickly the command can change. Proportional speed feedback and feed-forward set the motor drive.

## Timing comparison
{: #timing-and-what-the-tests-establish }

With our 4.0-inch wheels at 240 rpm, the ideal calculation gives **7.90 s** for 10 ft out and 10 ft back. That assumes the cart accelerates and brakes at the theoretical tipping limit. We used lower acceleration and added a pause before reversing to give the bar time to settle. Our Arduino sketch planned a **14.1 s** cycle, and the 10 ft practice video shows an out-and-back run of **about 14 s** from first motion to the final stop.
