---
layout: engineering
collection: projects
author_profile: false
share: false
title: CFD analysis of flow past a sphere
permalink: /projects/sphere-flow-cfd/
kicker: Computational fluid dynamics · Completed
context: Boston University · ME303 Fluid Mechanics · Fall 2026
summary: We simulated flow past a sphere in COMSOL. In silicone oil, drag was about 22% above the Stokes prediction. In water, the wake extended to the outlet at a Reynolds number of 1,000.
feature_order: 15
sort_date: "2026-12-04"
card_title: CFD analysis of flow past a sphere
card_category: Computational fluid dynamics
status: Completed
project_group: laboratory
card_image: /images/projects/me303/vorticity-card.png
card_image_width: 1425
card_image_height: 990
card_alt: COMSOL vorticity plots for water at Re = 100 and Re = 1,000. The wake extends to the outlet at the higher Reynolds number.
hero_image: /images/projects/me303/vorticity-comparison.png
hero_width: 1458
hero_height: 2034
hero_alt: Four COMSOL vorticity plots comparing two silicone-oil cases with two water cases. The strongest downstream wake is in water at Reynolds number 1,000.
hero_caption: Vorticity stays near the sphere in silicone oil. In water at Re = 1,000, the wake reaches the outlet. Each panel retains its original color scale.
excerpt: We simulated incompressible flow past a sphere in COMSOL across six orders of magnitude in Reynolds number and compared surface pressure and drag with analytical predictions.
result: Four simulated flow conditions · Re = 0.001–1,000
tldr_role: Two-person lab team
tldr_contribution: My lab partner and I compared pressure and drag from our simulations with analytical predictions.
tools: COMSOL Multiphysics · CFD · Fluid mechanics · Numerical analysis
---

## Overview

We used the same sphere for all four simulations. At low Reynolds numbers, viscosity dominated the flow and the two oil cases followed the drag trend predicted by Stokes’ law. In water, inertia became important. We looked at the pressure around the sphere to see how the wake affected the drag.

## Computational model

We used COMSOL Multiphysics to solve the incompressible flow equations in a **2D axisymmetric, single-phase laminar** model. The sphere had a **0.01 m radius**. The domain extended **0.125 m radially** and **0.5 m axially**, with the sphere center **0.075 m downstream of the inlet**.

We set a uniform inlet speed, a zero-pressure outlet, and a no-slip boundary on the sphere. The outer wall moved at the inlet speed. We used COMSOL’s physics-controlled extra-fine mesh and calculated drag by integrating the axial component of total stress over the sphere’s surface.

## Flow regimes

At nearly the same inlet speed, we saw a wake in water at **Re = 100** and creeping flow in silicone oil at **Re = 0.01**. The two fluids had similar densities, 1,000 kg/m³ for water and 971 kg/m³ for oil. The oil was 10,000 times as viscous as the water.

We used **Re = ρUD/μ** to set the inlet speed *U* for each case. The sphere diameter *D* stayed fixed, while density ρ and dynamic viscosity μ depended on the fluid. We used 0.001 Pa·s for water and 10 Pa·s for oil.

<p class="project-table-hint" aria-hidden="true">Swipe to view all columns</p>
<div class="project-table-region" role="region" aria-label="Simulated flow conditions, centerline inlet pressure, and sphere drag" tabindex="0" markdown="1">

| Fluid | Re | Inlet speed (m/s) | Inlet pressure (Pa) | Drag (N) |
| --- | ---: | ---: | ---: | ---: |
| Silicone oil | 0.001 | 0.00051 | 0.11134 | 0.00117 |
| Silicone oil | 0.01 | 0.0051 | 1.11060 | 0.01172 |
| Water | 100 | 0.005 | 3.5505 × 10⁻⁴ | 4.3572 × 10⁻⁶ |
| Water | 1,000 | 0.05 | 2.6024 × 10⁻² | 1.7502 × 10⁻⁴ |

</div>

In both oil cases, vorticity was concentrated near the sphere and decayed outward. In water, a layer of strong vorticity followed the sphere surface and extended into a downstream wake. The wake weakened within the domain at **Re = 100**, while vorticity remained visible at the outlet at **Re = 1,000**. Each case used its own color scale, so we interpreted the location and extent of the wake without comparing color intensity across cases.

## Surface pressure

We measured position along the sphere from the upstream stagnation point. Dividing arc length by the sphere radius *a* gave us the polar angle θ. At each angle, we subtracted the centerline inlet pressure *p*<sub>0</sub> in the table from the surface pressure to get **Δp = p(θ) − p<sub>0</sub>**.

For silicone oil, we divided Δp by the viscous stress scale μU/a. The two dimensionless pressure profiles differed by an average of about **0.25%** using the mean of each pair of values as the reference. Increasing the inlet speed tenfold had little effect on the shape of the scaled pressure curve.

{% include project-figure.html src="/images/projects/me303/silicone-oil-pressure.png" alt="Dimensionless pressure versus polar angle at Re = 0.001 and 0.01. In both plots the simulated curve starts above theory and ends below it." width="1878" height="819" caption="The green COMSOL curves cross the orange creeping-flow predictions near 57° in both oil cases. Farther around the sphere, the simulated pressure falls below the prediction." %}

For water, we divided Δp by the inlet dynamic pressure ½ρU². The simulations followed the potential-flow prediction near the front stagnation point, then diverged near the equator. In ideal potential flow, the front and rear pressure forces cancel. In our simulations, the no-slip boundary layer and separated wake left a lower rear pressure and a net pressure drag.

{% include project-figure.html src="/images/projects/me303/water-pressure.png" alt="Dimensionless pressure versus polar angle at Re = 100 and 1,000. Both simulated curves stay below the predicted rear pressure." width="1878" height="813" caption="The orange potential-flow curves recover to the front stagnation pressure at the rear of the sphere. The blue COMSOL curves show only partial recovery in the wake." %}

## Drag and the Stokes prediction

Stokes’ law gives **C<sub>D</sub> = 24/Re** when inertia is negligible compared with viscosity. Using the rounded inlet speeds in the table and the oil’s dynamic viscosity of **10 Pa·s**, the simulated drag forces were about **22% above** the Stokes prediction. This percentage uses the difference between simulated and predicted drag divided by the predicted force, 6πµaU. Both water cases fell outside the creeping-flow regime.

{% include project-figure.html src="/images/projects/me303/drag-coefficient.png" alt="Log-log plot showing two silicone-oil drag coefficients close to the Stokes line and two water drag coefficients farther above it" width="1557" height="927" caption="The silicone-oil points follow the low-Reynolds-number Stokes trend. The water points sit well above the extrapolated Stokes line." %}

## Model limitations

The analytical creeping-flow solution assumes an unbounded fluid and a pressure reference far upstream. Our finite outer boundary and nearby inlet reference can affect that comparison. We ran each case on one mesh. I’d vary the domain size and mesh spacing separately to see how much each affects the drag.

Our axisymmetric model forces the wake to stay symmetric around the flow axis. At Re = 1,000, I’d use a time-dependent 3D model to see how the wake changes downstream.

## My contribution

My lab partner and I ran the simulations, plotted the results, compared them with theory, and wrote the report together.
