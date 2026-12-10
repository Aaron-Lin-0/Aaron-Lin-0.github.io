---
layout: engineering
collection: projects
author_profile: false
share: false
title: Motor speed control cart
permalink: /projects/me360-speed-control/
kicker: Electromechanical design · Completed build
context: Boston University · ME360 · Fall 2026
summary: A four-wheel cart carried a freestanding 12-inch aluminum bar out and back. The challenge was to accelerate, reverse, and brake quickly enough to minimize run time while keeping the bar upright.
feature_order: 13
sort_date: "2026-12-09"
card_title: Motor speed control cart
card_category: Electromechanical design
status: Completed
project_group: engineering
excerpt: I designed the chassis in SolidWorks for a cart that had to carry an upright bar supported only at its base.
result: Our team completed 6 ft and 10 ft one-way classroom trials, returning to the start with the bar upright.
tldr_role: Cart CAD and team prototyping
tldr_contribution: I designed the chassis in SolidWorks. Vivian designed the printed wheels and Jinyu wrote the Arduino controller. We built, tested, and iterated as a team.
tools: SolidWorks · Arduino · Laser cutting · Encoder feedback
card_image: /images/projects/me360/speed-control-loaded-cart.jpg
card_alt: Four-wheel cart carrying a tall aluminum bar upright on its platform
card_image_width: 940
card_image_height: 690
hero_image: /images/projects/me360/speed-control-loaded-cart.jpg
hero_alt: Angled view of the loaded cart with a vertical aluminum bar resting on the baseplate and a tape marker alongside the cart
hero_width: 940
hero_height: 690
hero_caption: Practice footage shows the 12-inch bar standing on its bottom face during the out-and-back test.
---

[Watch the practice run](#run-footage-and-class-trials) · [Review the requirements](#requirements-and-verification)

## Run footage and class trials

In class, our team completed the mandatory 10 ft trial and the assigned 6 ft trial. Those are one-way distances, so the cart traveled 20 ft and 12 ft in total. The bar stayed upright through the final stop on both runs. Official times and classroom video are unverified.

The December 8 practice clip shows the cart leave the near tape marker, stop and reverse, then return with the bar standing. The source recording leaves the run distance unspecified.

{% capture lead_caption %}Out-and-back practice run · 0:14 · Silent. <a href="{{ '/files/me360-speed-control-out-and-back-720p.mp4' | relative_url }}" download>Download the practice run (720p)</a>.{% endcapture %}
<div class="video-grid" data-video-quality-grid>
  {% include project-video-quality.html stem="me360-speed-control-out-and-back" poster="/images/projects/me360/speed-control-out-and-back-poster.jpg" width=720 height=1280 figure_class="video-portrait" aria="Out-and-back practice run" download="out-and-back practice video" caption=lead_caption %}
</div>

<details>
  <summary>Watch the overhead practice runs</summary>
  <p>The filenames identify nominal one-way distances of 5, 7, and 10 ft. The clips show the bar staying upright as the cart travels away from the start, reverses, and returns. All three exports are silent.</p>
  <div class="video-grid" data-video-quality-grid>
    {% assign distances = '5,7,10' | split: ',' %}
    {% for distance in distances %}
      {% assign stem = 'me360-speed-control-' | append: distance | append: 'ft' %}
      {% assign poster = '/images/projects/me360/speed-control-' | append: distance | append: 'ft-poster.jpg' %}
      {% capture practice_caption %}Nominal {{ distance }} ft one-way practice run · <a href="{{ '/files/' | append: stem | append: '-720p.mp4' | relative_url }}" download>Download the {{ distance }} ft practice run (720p)</a>{% endcapture %}
      {% capture practice_label %}Nominal {{ distance }} ft one-way practice run{% endcapture %}
      {% include project-video-quality.html stem=stem poster=poster distance=distance aria=practice_label caption=practice_caption %}
    {% endfor %}
  </div>
</details>

## Requirements and verification

<p class="project-table-hint" aria-hidden="true">Swipe to view all columns</p>
<div class="project-table-region" role="region" aria-label="Cart requirements and evidence" tabindex="0" markdown="1">

| Assignment requirement | Design and evidence | Open check |
| --- | --- | --- |
| Carry a 12-inch 80/20 1010 bar supported only at its base, with no glue, fasteners, or side supports | The cart carries the bar on a flat platform. The practice footage shows it upright through reversal and return. | Obtain a loaded close-up showing the base contact. |
| Complete the mandatory 10 ft and assigned 5–10 ft trials from rest and back to rest | The team completed 10 ft and 6 ft one-way runs in class and observed the bar upright at the final stop. | Locate the official trial record or original classroom footage. |
| Derive the tipping limit and compare it with a SolidWorks linear-motion study | The nominal geometry gives a theoretical threshold of 2.68 ft/s². The archived clip shows a simplified moving model. | Recover the acceleration sweep or rerun it and compare the thresholds. |
| Use a wheeled rotary model, size the wheels, and find the fastest stable profile for 10 ft out and 10 ft back | Jinyu’s sizing analysis compares the 4.0 in wheels with a 4.94 in ideal diameter at 240 rpm. The shared sketch uses 3.987 in as its effective rolling diameter. | Verify the calibration and recover a complete simulated run with its cycle time. |
| Implement proportional speed feedback and refine the physical cart | The archived Arduino sketch uses encoder feedback and proportional speed correction with feed-forward. The team reduced commanded acceleration during testing. | Identify the sketch revision and settings used in each classroom trial. |
| Compare simulation with the competition time | The archive contains practice footage and a short model clip. | Recover the official 10 ft out-and-back time, measured through final bar settling, and compare it with the matching simulated cycle. |

</div>

## Design and build

I modeled the platform, axle mounts, axles, motor, and component layout as a SolidWorks assembly. The laser-cut platform carries the drivetrain and electronics and provides the flat surface for the upright bar. Vivian designed the printed wheels. Jinyu wrote the controller.

<div class="project-photo-pair">
{% include project-figure.html src="/images/projects/me360/speed-control-cart-side-view.jpg" alt="Side view of the red printed wheels, laser-cut baseplate, driver heatsink, and encoder wiring" width="1600" height="1200" caption="Side view showing the wheels, baseplate, and motor-driver wiring." %}
{% include project-figure.html src="/images/projects/me360/speed-control-cart-overhead-view.jpg" alt="Overhead view of the laser-cut platform with the Arduino Uno, motor driver, wiring, and four red wheels" width="1600" height="1200" caption="The Arduino Uno and motor driver share the platform with the axle assemblies and drivetrain." %}
</div>

{% include project-figure.html src="/images/projects/me360/speed-control-laser-cut-baseplate.jpg" alt="Laser cutting the perimeter of the flat cart platform" width="960" height="720" caption="The laser-cut baseplate ties the wheel assemblies together and provides the load surface." %}

Out-of-round printed wheels and an uneven classroom floor made the load harder to keep upright. In [one tuning run recorded by Jinyu Fang](https://github.com/jinvfang/jinyufang/blob/master/assets/videos/cart-run-tipped.mp4), the bar tips as the cart approaches the tape marker. We reduced the maximum commanded acceleration and retested. The cart completed both classroom distances with the load upright. The accelerations used in those trials remain unverified.

## Motion study and control

At the point of tipping, gravity and the apparent horizontal load produce equal moments about an edge of the bar’s base. For a uniform rigid bar on a level platform, assuming no sliding, the limiting acceleration is gravity times the base width divided by the height. With a nominal 1-inch base in the direction of motion and a 12-inch height, this gives **2.68 ft/s²**. The same idealized limit applies when braking, with the opposite edge acting as the pivot.

The SolidWorks excerpt shows the wheeled platform and upright bar moving in one direction. The full motion study, tipping threshold, and time for a complete simulated cycle still need verification.

<figure class="video-feature">
  <video controls loading="lazy" width="1280" height="720" preload="none" playsinline aria-label="SolidWorks model of the cart and upright bar moving in one direction">
    <source src="{{ '/files/me360-speed-control-motion-study.mp4' | relative_url }}" type="video/mp4">
    <a href="{{ '/files/me360-speed-control-motion-study.mp4' | relative_url }}">Download the SolidWorks motion excerpt</a>.
  </video>
  <figcaption>SolidWorks motion excerpt · 0:06 · Silent. <a href="{{ '/files/me360-speed-control-motion-study.mp4' | relative_url }}">Download the model clip</a>.</figcaption>
</figure>

Jinyu’s archived sketch plans a triangular or trapezoidal speed profile for each leg. Encoder position error adjusts the speed command, and a rate limit controls how quickly that command changes. The controller then uses proportional speed feedback and feed-forward to drive the motor. The sketch has a single one-way distance setting for the assigned run.

## Timing and what the tests establish

Jinyu Fang’s [cart writeup](https://github.com/jinvfang/jinyufang/blob/master/projects/CLOSED-LOOP-CONTROL.html) gives three benchmarks for the 10 ft out-and-back run. His idealized profile predicts **7.90 s** with 4.0 in wheels at the theoretical tipping limit. The archived firmware plans **14.1 s** with lower acceleration and a turnaround pause. He estimates **about 14 s** from a 10 ft practice recording, not from the official classroom trial.

The competition clock stops when the bar has fully settled. The official class time and a verified full-cycle SolidWorks result are still needed for the assignment’s timing comparison.
