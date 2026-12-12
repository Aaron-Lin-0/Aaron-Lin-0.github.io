---
layout: engineering
collection: projects
author_profile: false
share: false
title: Converging-diverging rocket nozzle
permalink: /projects/rocket-nozzle/
kicker: BU Rocket Propulsion Group · Completed
context: BU Rocket Propulsion Group · Hybrid Intro Project · Project Engineer · Fall 2024
summary: I designed and built a small rocket nozzle using compressible-flow calculations, CAD, pressure analysis, resin printing, and static-fire integration.
feature_order: 1
sort_date: "2024-09-01"
card_title: Rocket nozzle
card_category: BURPG · Propulsion
status: Completed
project_group: engineering
card_image: /images/projects/nozzle/exploded.jpg
card_image_width: 1000
card_image_height: 445
card_alt: Exploded CAD view of the rocket nozzle, adapter, bolts, and nuts
hero_image: /images/projects/nozzle/exploded.jpg
hero_width: 1000
hero_height: 445
hero_alt: Exploded CAD view showing the nozzle, adapter, bolts, and nuts
hero_caption: Exploded view of the nozzle and six-bolt adapter interface.
excerpt: I sized the flow path, modeled the nozzle and adapter, and checked the pressure load before fabricating a resin prototype.
result: 'Calculated thrust: 7.87 lbf · Pressure-only FEA: minimum factor of safety 2.12'
tldr_role: Project engineer
tldr_contribution: Flow-path sizing, CAD, drawings, pressure FEA, and fabrication planning.
tools: SolidWorks · FEA · Compressible flow · Resin printing
---

## Objective

I completed the Hybrid Intro Project with the [Boston University Rocket Propulsion Group](https://burpg.org/) (BURPG). New members design, manufacture, and static-fire a small rocket nozzle while learning how the group reviews engineering work.

I led the mechanical work. Using *Rocket Propulsion Elements* as my main reference, I calculated the nozzle performance and geometry, created the part and assembly CAD, produced the drawings, ran the pressure FEA, and planned the resin-printing process. I delivered that work through conceptual, preliminary, and critical design reviews, then helped integrate the nozzle with the team's electrical control and data-acquisition system.

## Approach

The starting requirements were an 80 psi chamber pressure, 3250 K chamber temperature, 13 g/s mass flow, and a 2.1 psia target exit pressure corresponding to approximately 45,000 ft. The full assembly also had to stay within a maximum diameter of 1.05 inches.

I used one-dimensional isentropic-flow relations to size the throat and exit. The final design had an exit-to-throat area ratio of 6.521. I then modeled the nozzle and a six-bolt adapter that connected it to the team's 1-inch NPT chamber.

We chose resin printing because it could produce the internal geometry within the project schedule. The material's temperature sensitivity meant that the structural simulation could only address the pressure load.

## CAD and mechanical interface

The part model translated the calculated flow path into a component that could be fabricated and joined to the test assembly. The CDR included orthographic, section, and isometric views, followed by an assembly drawing showing the nozzle, adapter, fasteners, and sealing geometry.

I used the section views to communicate the internal passage and the interface with the chamber. The exploded assembly made the part order and fastener arrangement visible during review. The CDR's SolidWorks model estimated a nozzle mass of about 40 g. For this stationary test article, the design review emphasized fit and fabrication over mass reduction.

{% include project-figure.html src="/images/projects/nozzle/assembly-drawing.png" alt="Nozzle and adapter engineering drawing with section, detail, assembled, and exploded views" width="2720" height="1760" caption="Nozzle and adapter assembly drawing with section, detail, assembled, and exploded views." %}

{% include project-figure.html src="/images/projects/nozzle/part-drawing.png" alt="Engineering drawing of the nozzle with section, detail, front, and isometric views" width="2200" height="1424" caption="Nozzle part drawing showing the internal flow path without the attaching adapter." %}

<div class="actions">
  <a class="portfolio-button" href="{{ '/files/nozzle-adapter-assembly-drawing.pdf' | relative_url }}">Open assembly drawing (PDF)</a>
  <a class="portfolio-button" href="{{ '/files/nozzle-part-drawing.pdf' | relative_url }}">Open nozzle drawing (PDF)</a>
</div>

## Analysis

I created a custom resin material in SolidWorks using the supplied density and tensile-strength information. The yield-strength input was an estimate derived from tensile strength. The resulting factor of safety therefore depends on that material assumption as well as the applied loads and fixtures.

The CDR documented the mesh and the pressure-load setup. Fixed regions represented the fastener interfaces at the flange, which simplified the support provided by the assembled joint. This was a pressure-load study with idealized supports. The review material provides a single mesh result, leaving mesh convergence and joint compliance for further validation.

<p class="project-table-hint" aria-hidden="true">Swipe to view all columns</p>
<div class="project-table-region" role="region" aria-label="Nozzle pressure analysis table" tabindex="0" markdown="1">

| Quantity | Design-review value | Use in the model |
| --- | --- | --- |
| Chamber pressure | 80 psi | Applied chamber load |
| Throat pressure | Approximately 46.3 psi | Applied throat load |
| Maximum von Mises stress | 11.90 MPa | Computed stress in the pressure model |
| Assumed yield strength | 25.20 MPa | Estimated as 70% of resin tensile strength |
| Minimum factor of safety | **2.12** | Result under those material and boundary assumptions |

</div>

My flow calculations predicted **7.87 lbf (35.0 N) of thrust** under optimal conditions. The pressure-only model produced a minimum factor of safety of **2.12**. Before using that result to predict hot-fire performance, I would add temperature-dependent resin properties and heat transfer to the analysis.

{% include project-figure.html src="/images/projects/nozzle/stress.jpg" alt="Nozzle von Mises stress contour with stress concentrated near the flange" width="1246" height="936" caption="Pressure-only von Mises stress result. The design-review report records a peak stress of 11.90 MPa. The plot exaggerates deformation." %}

{% include project-figure.html src="/images/projects/nozzle/fos.jpg" alt="Factor-of-safety contour of the nozzle showing local low-margin regions near the flange" width="1203" height="959" caption="The same pressure model gives a minimum factor of safety of 2.12." %}

## Manufacturing decision

The CDR considered machining on a lathe and additive manufacturing. Turning offered hands-on machining experience, but the internal geometry and the number of teams sharing the manufacturing schedule made it a more involved route for the introductory project. Resin printing let us fabricate directly from the CAD model within that schedule.

That choice left a thermal limitation. The CDR explicitly identified melting during the static fire as a concern, and the wall thickness came from a preliminary design choice. The analysis presented at review addressed pressure loading. Thermal behavior and temperature-dependent material strength remained open questions.

## CDR feedback

The December 2024 review covered the calculations, design rationale, drawings, material definition, mesh, boundary conditions, manufacturing plan, and ground-support electronics. Reviewers recorded positive feedback on those mechanical sections and requested clearer scales on the stress and factor-of-safety plots.

The figures above retain the original CDR output, with the reported numerical values stated in the table and captions. The feedback also marked instrumentation testing and calibration procedures incomplete. That gap limits the comparison between the analytical predictions and the later static fire.

## Build and test

I printed the nozzle, integrated it with the chamber and seals, and helped assemble the relay ignition circuit for the static fire.

<div class="video-grid">
  <figure>
    <video controls preload="none" playsinline poster="{{ '/images/projects/nozzle/hotfire-poster.jpg' | relative_url }}">
      <source src="{{ '/files/nozzle-hotfire-real-time.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/files/nozzle-hotfire-real-time.mp4' | relative_url }}">Download the real-time hot-fire video</a>.
    </video>
    <figcaption>Hot-fire test at normal speed.</figcaption>
  </figure>
  <figure>
    <video controls preload="none" playsinline poster="{{ '/images/projects/nozzle/hotfire-poster.jpg' | relative_url }}">
      <source src="{{ '/files/nozzle-hotfire-slow-motion.mp4' | relative_url }}" type="video/mp4">
      <a href="{{ '/files/nozzle-hotfire-slow-motion.mp4' | relative_url }}">Download the slow-motion hot-fire video</a>.
    </video>
    <figcaption>Slow-motion recording, approximately 1/8 real-time speed.</figcaption>
  </figure>
</div>

### Lessons and validation

The pressure model supported the design review and fabrication decision, while the hot-fire recording demonstrated system integration rather than quantified nozzle performance. For a second iteration, I would pair a mesh-converged thermal-structural model with chamber-pressure measurements, wall-temperature data, and a documented post-fire inspection. That would allow a direct comparison between the analysis and the test.

The review reinforced two documentation practices I would carry forward. Material estimates and support assumptions belong beside a simulation result, and a test plan needs to identify how each reported quantity will be measured and calibrated. The calculated thrust and pressure-only factor of safety on this page describe the design model under its stated assumptions.
