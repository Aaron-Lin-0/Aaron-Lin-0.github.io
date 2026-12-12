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
  I modeled the gearbox and machined both shafts for a 7 kg design load. In the bench test, we lifted a jug marked 6.35 kg.
  <a href="#objective-and-demonstration">Watch the 30-second bench test</a>.
feature_order: 12
sort_date: "2026-12-02"
card_title: Motor-driven lifting gearbox
card_category: Mechanical design
status: Completed
project_group: engineering
excerpt: I led the SolidWorks assembly design and machined both shafts for a compact 18-to-24-tooth gearbox.
result: From 0:08 to 0:20, I estimate the 6.35 kg jug rose 28 cm, averaging 2.3 cm/s. I couldn't verify the full 2 ft of required travel from the video.
tldr_role: CAD lead
tldr_contribution: I modeled the gearbox and pulley in SolidWorks, machined both shafts, and prepared the cover profile for laser cutting.
tools: SolidWorks · Fusion 360 CAM · CNC milling and turning · Laser cutting
card_image: /images/projects/me358-gearbox/assembled-gearbox.jpg
card_alt: Three-quarter view of the bench-mounted gearbox with its cover, winding line, and output spool
card_image_width: 1129
card_image_height: 1110
hero_image: /images/projects/me358-gearbox/assembled-gearbox.jpg
hero_alt: Bench-mounted gearbox with a white HDPE casing, a dark front cover, and line wound around the output spool
hero_width: 1129
hero_height: 1110
hero_fit: intrinsic
hero_caption: The gearbox bolts to the supplied motor fixture and winds the lifting line on a printed spool.
---

[Review the requirements](#requirements-and-verification)

## Objective and demonstration

The jug starts on the floor. At **0:29** it hangs clear of the floor.

<div class="project-photo-pair">
<figure class="project-figure video-feature video-feature--portrait">
  <video controls loading="lazy" width="580" height="1280" preload="none" playsinline aria-label="Gearbox bench test with a 6.35 kg jug" poster="{{ '/images/projects/me358-gearbox/bench-test-poster.jpg' | relative_url }}">
    <source src="{{ '/files/me358-gearbox-demonstration.mp4' | relative_url }}" type="video/mp4">
    <a href="{{ '/files/me358-gearbox-demonstration.mp4' | relative_url }}" download>Download the gearbox demonstration</a>.
  </video>
  <figcaption>6.35 kg bench test · 0:30 · Silent. <a href="{{ '/files/me358-gearbox-demonstration.mp4' | relative_url }}" download>Download the recording</a>.</figcaption>
</figure>
{% include project-figure.html src="/images/projects/me358-gearbox/bench-lift-end.jpg" alt="Jug marked 14 pounds and 6.35 kilograms hanging from a carabiner above the shop floor" width="960" height="720" caption="The jug hanging at the end of the recorded run (0:29)." %}
</div>

## Design requirements
{: #requirements-and-verification }

The design target was a 7 kg load. The revised bench test called for 2 ft of travel. We sized the drivetrain with a 20% torque allowance for frictional losses and designed the casing to locate on the supplied motor fixture.

## How it works

I built the SolidWorks assembly around the supplied motor fixture and gear selection. Two diagonal mounting pins locate the HDPE casing. The input shaft drives the 18-tooth gear, which meshes with the 24-tooth gear and turns the output shaft.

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

At steady lift, the 7 kg design load puts about **68.6 N** of tension on the line. At the assumed single-layer winding radius of 0.185 inches, that requires **0.323 N·m (3.29 kgf·cm)** at the output shaft. For the 24-tooth gear, that corresponds to about **25.4 N** of tangential tooth force and **9.3 N** of separating force at a 20° pressure angle. The gear comparison uses the motor’s nominal 100 rpm and adds 20% to the calculated motor torque.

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

We chose the small gears first and sized the winding end of the output shaft around that ratio. The 36-to-48 pair also gives **75 rpm** and needs twice the shaft spacing. At the assumed winding radius, the smaller pair leaves **0.54 kgf·cm** of torque margin and gives a calculated lift speed of **3.69 cm/s**. The SolidWorks motion study returned **3.70 cm/s** with the motor speed fixed at 100 rpm.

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

In the recorded run, we lifted a jug marked 6.35 kg. I estimate the jug rose about **28 cm at 2.3 cm/s** over the 12-second segment from 0:08 to 0:20.

{% include project-figure.html src="/images/projects/me358-gearbox/wound-spool.jpg" alt="Close-up of the output shaft with wound line and a knot next to the black spool flange" width="800" height="600" caption="The knot and cord wraps added to the winding diameter at the output shaft." %}

The cord slipped when we tried to hold it with a knot, so we switched to double-sided tape. The tape held through the lift, but it also thickened the surface the first wraps sit on. I measured **0.400 inches (10.16 mm)** across the tape. With an assumed 1 mm cord, the first wrap brings the modeled torque for a 7 kg lift to **3.52 kgf·cm**, close to the motor’s **3.50 kgf·cm** rating. Stacked wraps increase the effective diameter and the torque needed to lift the same load. We saw intermittent stalling during testing. Friction, alignment, and starting torque could also have contributed.

Next time I’d measure the supplied fixture before designing around it. I’d size the winding surface for the largest effective diameter over the full lift, then compare gear ratios at that diameter. A marked 2 ft test could track lift distance, elapsed time, and motor speed under load.
