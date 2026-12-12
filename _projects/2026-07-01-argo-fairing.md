---
layout: engineering
collection: projects
author_profile: false
share: false
title: ARGO aerodynamic fairing
permalink: /projects/argo-fairing/
kicker: BU Rocket Propulsion Group · In progress
context: Project Engineer · July 2026–present · Status updated September 12, 2026
summary: Ongoing aerodynamic design work for a cover around ARGO's external downcomer and wiring.
feature_order: 0
sort_date: "2026-07-01"
card_title: ARGO aerodynamic fairing
card_category: BURPG · Aerodynamics
status: In progress
project_group: engineering
card_image: /images/projects/argo/ansys-model.png
card_image_width: 1920
card_image_height: 998
card_alt: Side view of the ARGO aerodynamic fairing geometry prepared for ANSYS analysis
hero_image: /images/projects/argo/side-layout.png
hero_width: 2117
hero_height: 380
hero_alt: Side view of the ARGO rocket showing the external downcomer and aft fairing concept
hero_caption: Side-view packaging model showing the external line and an early aft fairing concept.
excerpt: I am comparing leading-edge, midsection, and boattail geometries against the previous Icarus aerocover.
result: Conceptual Design Review completed September 2026
tldr_role: Project engineer
tldr_contribution: Fairing geometry and aerodynamic comparison against the previous Icarus aerocover.
tools: ANSYS Fluent · OpenRocket · Supersonic flow
---

## Objective

ARGO routes a downcomer and wiring along the outside of the rocket, which creates aerodynamic, thermal, and packaging challenges. I am helping evaluate a fairing that protects those components while limiting drag.

I am analyzing the vehicle at a **Mach 2.81 design condition** with ANSYS Fluent, OpenRocket, and first-principles calculations. The team completed its Conceptual Design Review on September 3, 2026, and is now preparing for its Preliminary Design Review.

## Approach

I am comparing:

- the previous Icarus aerocover as a baseline;
- leading-edge profiles, midsection shapes, and trailing-edge or boattail concepts, including tangent-ogive and power-law profiles; and
- drag and thermal behavior alongside geometry accuracy, cost, attachment, and manufacturing constraints.

A fairing attached to a rocket body is only a partial revolution, so results from a fully revolved nose cone do not transfer directly. Each comparison therefore uses the installed geometry and the same reference area.

{% include project-figure.html src="/images/projects/argo/ansys-model-transparent.png" alt="Transparent side view of the ARGO fairing concept showing the external downcomer and wiring beneath the cover" width="1920" height="998" caption="Transparent installed-geometry view showing the protected routing beneath the preliminary fairing concept." %}

## Current status

Current work covers stagnation temperature and pressure, early material screening, and candidate CFD models. For Preliminary Design Review, I am preparing a baseline-versus-candidate comparison with common boundary conditions, followed by a manufacturing and attachment recommendation.
