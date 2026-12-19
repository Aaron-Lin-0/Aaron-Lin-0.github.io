---
layout: engineering
collection: projects
author_profile: false
share: false
title: Motor-driven lifting gearbox
permalink: /projects/me358-gearbox/
kicker: Mechanical design · Completed
context: "Boston University · ME359: Introduction to CAD/CAM · Fall 2026"
summary: >-
  We designed the gearbox to lift 7 kg. On the bench, we lifted a 6.35 kg jug.
  <a href="#objective-and-demonstration">Watch the 30-second bench test</a>.
feature_order: 12
sort_date: "2026-12-02"
card_title: Motor-driven lifting gearbox
card_category: Mechanical design
status: Completed
project_group: engineering
excerpt: I led the SolidWorks assembly design and machined both shafts for a compact lifting gearbox.
result: We lifted a 6.35 kg jug at an estimated average speed of 2.3 cm/s over 12 seconds.
tldr_role: CAD lead
tldr_contribution: I modeled the gearbox and pulley in SolidWorks, machined both shafts, and prepared the cover profile for laser cutting.
tools: SolidWorks · Fusion 360 CAM · CNC milling and turning · Laser cutting
card_image: /images/projects/me358-gearbox/assembled-gearbox.jpg
card_alt: Three-quarter view of the bench-mounted gearbox with its cover, winding line, and output spool
card_image_width: 1129
card_image_height: 1110
hero_video: /files/me358-gearbox-orbit-1080p60.mp4
hero_image: /images/projects/me358-gearbox/assembly-render.png
hero_alt: CAD animation showing the spool and acrylic cover sliding off to reveal the two rotating spur gears
hero_width: 1920
hero_height: 1080
hero_caption: Two turns of the orange input gear give one and a half turns of the blue output gear in the opposite direction. CAD animation · 0:20 · Silent.
---

[See the gears turn](#how-it-works) · [Review the requirements](#requirements-and-verification)

## Objective and demonstration

The motor turns the spool to wind up the line. At **0:29**, the jug hangs clear of the floor.

<div class="project-photo-pair">
<figure class="project-figure video-feature video-feature--portrait">
  <video controls loading="lazy" width="580" height="1280" preload="none" playsinline aria-label="Gearbox bench test with a 6.35 kg jug" poster="{{ '/images/projects/me358-gearbox/bench-test-poster.jpg' | relative_url }}">
    <source src="{{ '/files/me358-gearbox-demonstration.mp4' | relative_url }}" type="video/mp4">
    <track kind="captions" srclang="en" label="English" src="{{ '/files/me358-gearbox-demonstration-en.vtt' | relative_url }}">
    <a href="{{ '/files/me358-gearbox-demonstration.mp4' | relative_url }}" download>Download the gearbox demonstration</a>.
  </video>
  <figcaption>6.35 kg bench test · 0:30 · Original audio with English captions. <a href="{{ '/files/me358-gearbox-demonstration.mp4' | relative_url }}" download>Download the recording</a>.</figcaption>
</figure>
{% include project-figure.html src="/images/projects/me358-gearbox/assembled-gearbox.jpg" alt="Bench-mounted gearbox with a white HDPE casing, a dark front cover, and line wound around the output spool" width="1129" height="1110" caption="The finished gearbox on the test bench with the lifting line wound around the printed spool." %}
</div>

## Design requirements
{: #requirements-and-verification }

The goal was to lift 7 kg as quickly as possible over 2 ft of travel. We added 20% to the calculated motor torque to account for friction.

## How it works

Our instructor supplied the waterjet-cut aluminum gears. I modeled the gearbox in SolidWorks around the two pins that locate the HDPE casing on the motor fixture. The 18-tooth input gear drives the 24-tooth gear on the output shaft.

<div class="video-grid">
  {% include project-cad-video.html src="/files/me359-gear-train.mp4" poster="/images/projects/me358-gearbox/me359-gear-train-poster.jpg" label="SolidWorks cutaway of the lifting gearbox" caption="The smaller orange gear drives the blue gear on the spool shaft." duration="0:06" %}
<figure>
  <video controls loading="lazy" width="1920" height="1080" preload="none" playsinline aria-label="CAD turntable showing the assembled gearbox from the spool side around to the motor mount" poster="{{ '/images/projects/me358-gearbox/turntable-poster.jpg' | relative_url }}">
    <source src="{{ '/files/me358-gearbox-turntable-1080p60.mp4' | relative_url }}" type="video/mp4">
    <a href="{{ '/files/me358-gearbox-turntable-1080p60.mp4' | relative_url }}" download>Download the assembly turntable</a>.
  </video>
  <figcaption>The motor sits behind the fixture, opposite the spool. CAD turntable · 0:12 · Silent. <a href="{{ '/files/me358-gearbox-turntable-1080p60.mp4' | relative_url }}" download>Download turntable</a>.</figcaption>
</figure>
</div>

I designed the gear pockets at 0.85 and 1.10 inches in diameter so the gears could turn without rubbing the casing. The first fixture differed from its CAD model. The mounting pins lined up, but the input shaft missed the motor coupler. The assembly fit a second fixture.

<div class="project-photo-pair">
<figure class="project-figure">
  <a class="project-image-link" href="{{ '/images/projects/me358-gearbox/bracket-face.jpg' | relative_url }}">
    <svg viewBox="0 0 592 740" width="100%" style="display:block;height:auto" role="img" aria-labelledby="fixture-label">
      <title id="fixture-label">Motor bracket with the casing removed. Labels identify the upper-right and lower-left locating pins and the motor shaft near the center of the circular recess.</title>
      <image href="{{ '/images/projects/me358-gearbox/bracket-face.jpg' | relative_url }}" width="592" height="740" />
      <g fill="none" stroke="white" stroke-width="6">
        <path d="M445 53 L528 100 M164 220 L292 224 M190 595 L139 644" />
      </g>
      <g fill="none" stroke="#24201d" stroke-width="2">
        <path d="M445 53 L528 100 M164 220 L292 224 M190 595 L139 644" />
      </g>
      <g fill="#24201d">
        <rect x="289" y="30" width="160" height="40" rx="4" />
        <rect x="9" y="198" width="158" height="40" rx="4" />
        <rect x="183" y="568" width="160" height="40" rx="4" />
      </g>
      <g fill="white" font-family="Arial, sans-serif" font-size="26" text-anchor="middle">
        <text x="369" y="59">Locating pin</text>
        <text x="88" y="227">Motor shaft</text>
        <text x="263" y="597">Locating pin</text>
      </g>
    </svg>
  </a>
  <figcaption>The pins locate the casing. Its input shaft also has to line up with the motor coupler.</figcaption>
</figure>
{% include project-figure.html src="/images/projects/me358-gearbox/assembly-side.jpg" alt="Assembled gearbox from above, with the motor at left, white casing in the middle, and acrylic cover and spool at right" width="640" height="800" caption="Installed assembly, from motor to spool." %}
</div>

## Gear selection
{: #gear-selection-and-winding-radius }

We chose the 18-tooth and 24-tooth gears to keep the shafts **0.875 inches** apart. At the motor’s nominal 100 rpm, the spool turns at **75 rpm**. The 36-tooth and 48-tooth gears give the same reduction but need twice the spacing.

At steady lift, the 7 kg design load puts about **68.6 N** of tension on the line. At the assumed single-layer winding radius of 0.185 inches, that requires **0.323 N·m (3.29 kgf·cm)** at the output shaft. For the 24-tooth gear, that corresponds to about **25.4 N** of tangential tooth force and **9.3 N** of separating force at a 20° pressure angle. The comparison below uses the motor’s nominal 100 rpm and includes the 20% friction allowance.

<p class="project-table-hint" aria-hidden="true">Swipe to view all columns</p>
<div class="project-table-region" role="region" aria-label="Selected gear comparisons for the 7 kg load" tabindex="0" markdown="1">

| Driver → driven | Modeled output speed | Adjusted motor torque | Shaft spacing (inches) |
| --- | --- | --- | --- |
| 24 → 18 | 133.3 rpm | 5.26 kgf·cm | 0.875 |
| 24 → 24 | 100 rpm | 3.95 kgf·cm | 1.000 |
| **18 → 24 (selected)** | **75 rpm** | **2.96 kgf·cm** | **0.875** |
| 36 → 48 | 75 rpm | 2.96 kgf·cm | 1.750 |
| 24 → 36 | 66.7 rpm | 2.63 kgf·cm | 1.250 |

</div>

We sized the winding end of the output shaft around the selected gear ratio. At a winding radius of 0.185 inches, the calculated torque margin was **0.54 kgf·cm** and the predicted lift speed was **3.69 cm/s**. The SolidWorks motion study gave **3.70 cm/s** with the motor fixed at 100 rpm.

## Fabrication

We programmed the HDPE casing in Fusion 360. We faced the stock for a flat mounting surface, milled the gear pocket, and machined the shaft openings and mounting holes.

I turned both shafts on the CNC lathe and cut the D-flats on a manual mill. We held each shaft in a collet clamped in the vise and checked the fit against the gears and coupler. I reduced the diameter of the winding end on a manual lathe to give the printed pulley a thicker wall without increasing its outside diameter.

<div class="project-photo-pair">
{% include project-figure.html src="/images/projects/me358-gearbox/shaft-cnc-lathe.jpg" alt="Metal shaft stock and cutting tool inside the enclosed CNC lathe" width="840" height="1050" caption="Turning a shaft on the CNC lathe." %}
{% include project-figure.html src="/images/projects/me358-gearbox/shaft-flat-milling-setup.jpg" alt="Shaft protruding from a vise beside the end mill" width="840" height="1050" caption="Manual mill setup for cutting the flat on a D-shaft." %}
</div>

I exported the acrylic cover profile from SolidWorks and modeled the pulley for printing at BU’s Engineering Product Innovation Center (EPIC). We checked the fit of the gears and shafts in the casing before installing the laser-cut cover and 3D-printed pulley.

<div class="project-photo-pair">
{% include project-figure.html src="/images/projects/me358-gearbox/gear-and-shaft-fit-up.jpg" alt="Two meshing gears and the protruding output shaft in the white casing during fabrication" width="840" height="1050" caption="Gear and shaft fit-up before installing the cover and spool." %}
{% include project-figure.html src="/images/projects/me358-gearbox/acrylic-cover-laser-cutting.jpg" alt="Laser cutter head cutting the acrylic cover on a honeycomb bed" width="840" height="1050" caption="Laser cutting the acrylic cover from the SolidWorks profile." %}
</div>

## Bench results

From **0:08 to 0:20** in the video, I estimate the 6.35 kg jug rose **28 cm**, an average of **2.3 cm/s**.

<div class="project-photo-pair">
{% include project-figure.html src="/images/projects/me358-gearbox/bench-lift-end.jpg" alt="Jug marked 14 pounds and 6.35 kilograms hanging from a carabiner above the shop floor" width="960" height="720" caption="The jug hanging at the end of the recorded run (0:29)." %}
{% include project-figure.html src="/images/projects/me358-gearbox/wound-spool.jpg" alt="Close-up of the output shaft with wound line and a knot next to the black spool flange" width="800" height="600" caption="The knot and cord wraps added to the winding diameter at the output shaft." %}
</div>

The cord slipped when we secured it with a knot, so we switched to double-sided tape. The tape held through the lift. I measured a winding diameter of **0.400 inches (10.16 mm)** over the tape.

The motor stalled intermittently during testing. With the taped diameter and an assumed 1 mm cord, the first wrap brings the calculated motor torque for a 7 kg lift to **3.52 kgf·cm**, close to the motor’s **3.50 kgf·cm** rating. Each additional layer of cord increases the winding radius and the torque needed to lift the same load.
