---
title: "Stress Concentration Factor Analysis of Perforated Steel Plate"
description: "A finite element study of stress concentration factors in perforated A36 structural steel plates using ABAQUS, element comparison, mesh refinement, and classical elasticity validation."
date: 2025-09-01
category: "Finite Element Analysis"
role: "Researcher"
technologies:
  - ABAQUS 6.14-5
  - ABAQUS/Standard
  - Finite Element Analysis
  - Python
featuredImage: "images/projects/perforated-steel-plate-analysis/featured.png"
---

## Project Overview

This project presents a comprehensive **Finite Element Analysis (FEA)** of a perforated A36 structural steel plate to evaluate the **Stress Concentration Factor (SCF)** as a function of the **hole diameter-to-plate width ratio (d/D)**. The study was conducted using **ABAQUS 6.14-5** under uniaxial tensile loading, with a systematic comparison of element types and mesh refinement strategies.

Stress concentrations at geometric discontinuities such as holes and notches are a leading cause of fatigue failure in structural components. This project quantifies these effects numerically, providing insight applicable to shipbuilding, marine, and mechanical engineering design.

![Problem setup: perforated steel plate under uniaxial tensile loading with central circular hole](/images/projects/perforated-steel-plate-analysis/problem_setup.png)

## Objectives

- Numerically evaluate the **Stress Concentration Factor (SCF / Kt)** for varying d/D ratios
- Investigate the influence of **hole geometry** on stress amplification
- Compare four element types: T3 (CST), T6 (LST), Q4, and Q8
- Conduct mesh sensitivity analysis through h-convergence and p-convergence
- Validate results against classical elasticity theory

## Problem Definition

### Plate Geometry

| Parameter | Value |
|-----------|-------|
| Length (L) | 300 mm |
| Width (D) | 60 mm |
| Thickness (t) | 6 mm |
| Model Type | Quarter-symmetric, plane-stress |

### Hole Configurations

| Case | Hole Diameter (d) | d/D Ratio | Hole Radius (r) |
|------|-------------------|-----------|-----------------|
| 1 | 6 mm | 0.10 | 3 mm |
| 2 | 18 mm | 0.30 | 9 mm |
| 3 | 30 mm | 0.50 | 15 mm |

### Material Properties: A36 Structural Steel

| Property | Value |
|----------|-------|
| Modulus of Elasticity (E) | 210 x 10^3 MPa |
| Poisson's Ratio (nu) | 0.30 |
| Density (rho) | 7.85 x 10^-9 kg/mm^3 |
| Behavior | Linear elastic, isotropic |

### Loading Conditions

| Load Level | Applied Load (kN) | Nominal Stress (MPa) |
|------------|-------------------|----------------------|
| 30% Yield | 13.4 kN | 37.22 MPa |
| 60% Yield | 26.8 kN | 74.44 MPa |
| 90% Yield | 40.2 kN | 111.67 MPa |

> Yield load determined experimentally: **44.67 kN**

## Methodology

### Modeling Workflow in ABAQUS

```text
Start -> Part Creation -> Material Definition -> Section Assignment
      -> Step Definition -> Loads & BCs -> Mesh Generation
      -> Job Submission -> Post-Processing -> SCF Extraction
```

### Key Modeling Decisions

- **Quarter-symmetry model** used to reduce computational cost while preserving accuracy
- **Plane-stress assumption** applied because thickness is much smaller than in-plane dimensions
- Modeled domain: **150 mm x 30 mm** with a quarter-circular hole
- Boundary conditions:
  - Left edge: `U1 = 0` (symmetry)
  - Bottom edge: `U2 = 0` (symmetry)
  - Right edge: uniform tensile pressure load

![Quarter-symmetric model with applied loads and boundary conditions](/images/projects/perforated-steel-plate-analysis/quarter_model_bc.png)

### Nominal Stress Calculation

$$\sigma_{nom} = \frac{F}{A_{net}} = \frac{F}{(w - d) \times t}$$

### SCF Definition

$$K_t = \frac{\sigma_{max}}{\sigma_{nom}}$$

where $\sigma_{max}$ is extracted from ABAQUS at the hole edge using the S11 component.

## Mesh Strategy

Two mesh densities were evaluated for mesh sensitivity:

| Mesh Type | Global Max Size | Global Min Size | Local Hole Edge |
|-----------|-----------------|-----------------|-----------------|
| Coarse | 5 mm | 3 mm | 3 mm |
| Fine | 2 mm | 0.5 mm | 0.5 mm |

All final results use the fine mesh configuration. Local edge seeding was applied at the hole boundary to capture steep stress gradients.

![Fine mesh with local refinement at the hole boundary](/images/projects/perforated-steel-plate-analysis/mesh_fine.png)

### Element Types Compared

| Element | Type | Nodes | Strain Field |
|---------|------|-------|--------------|
| **T3** | Linear triangular (CST) | 3 | Constant |
| **T6** | Quadratic triangular (LST) | 6 | Linear |
| **Q4** | Linear quadrilateral | 4 | Linear |
| **Q8** | Quadratic quadrilateral | 8 | Quadratic |

## Results

### von Mises Stress Contours

Stress concentration is clearly visible at the hole boundary for all configurations, with the far-field stress remaining nearly uniform.

#### d = 6 mm (d/D = 0.10), Load: 40.2 kN

![von Mises stress for d=6 mm using Q4 and Q8 elements](/images/projects/perforated-steel-plate-analysis/vonmises_d6_Q4.png)
![von Mises stress for d=6 mm using T3 and T6 elements](/images/projects/perforated-steel-plate-analysis/vonmises_d6_T3.png)

#### d = 18 mm (d/D = 0.30), Load: 40.2 kN

![von Mises stress for d=18 mm using Q4 and Q8 elements](/images/projects/perforated-steel-plate-analysis/vonmises_d18_Q4.png)

#### d = 30 mm (d/D = 0.50), Load: 40.2 kN

![von Mises stress for d=30 mm using Q8 and T3 elements](/images/projects/perforated-steel-plate-analysis/vonmises_d30_Q8.png)

### S11 Normal Stress Contours

S11, the axial stress in the loading direction, is used as the primary basis for SCF evaluation.

![S11 contours for d=6 mm using Q4 and Q8 elements](/images/projects/perforated-steel-plate-analysis/S11_d6_Q4.png)

### Maximum Stress Summary Tables

#### d = 6 mm: Maximum S11 Stress (MPa)

| Load (kN) | T3 | T6 | Q4 | Q8 |
|-----------|----|----|----|----|
| 13.4 | 100.1 | 113.0 | 113.8 | 114.6 |
| 26.8 | 226.0 | 225.8 | 227.6 | 226.9 |
| 40.2 | 340.0 | 339.5 | 379.9 | 378.6 |

#### d = 18 mm: Maximum S11 Stress (MPa)

| Load (kN) | T3 | T6 | Q4 | Q8 |
|-----------|----|----|----|----|
| 13.4 | 126.2 | 125.7 | 126.6 | 125.7 |
| 26.8 | 252.4 | 251.4 | 253.3 | 251.4 |
| 40.2 | 378.6 | 377.1 | 379.9 | 377.1 |

#### d = 30 mm: Maximum S11 Stress (MPa)

| Load (kN) | T3 | T6 | Q4 | Q8 |
|-----------|----|----|----|----|
| 13.4 | 161.2 | 161.9 | 162.5 | 161.9 |
| 26.8 | 322.5 | 323.7 | 325.0 | 323.7 |
| 40.2 | 483.7 | 485.6 | 487.5 | 485.6 |

### Stress Concentration Factor Results

SCF was computed using net-section nominal stress:

$$\sigma_{nom} = \frac{F}{((w - d) \times t)}$$

#### Summary: Kt Based on S11, Q4 Element

| d/D | Load 13.4 kN | Load 26.8 kN | Load 40.2 kN |
|-----|--------------|--------------|--------------|
| 0.10 (d=6 mm) | 2.75 | 2.75 | 2.75 |
| 0.30 (d=18 mm) | 2.38 | 2.38 | 2.38 |
| 0.50 (d=30 mm) | 2.18 | 2.18 | 2.18 |

> Kt is **independent of load magnitude** under linear elastic conditions, confirming numerical consistency.

### Element Type Comparison

| Element | Accuracy | Notes |
|---------|----------|-------|
| **T3** | Low | Underestimates peak stress due to constant strain and excessive stiffness |
| **Q4** | Good | Good accuracy with mesh refinement |
| **T6** | Very good | Better than T3 with smooth stress capture |
| **Q8** | Excellent | Most accurate, with smooth contours and high consistency |

## Key Findings

### Effect of d/D Ratio on SCF

| d/D | Kt (Q4, S11-based) | Trend |
|-----|---------------------|-------|
| 0.10 | ~2.75 | Higher SCF |
| 0.30 | ~2.38 | Moderate |
| 0.50 | ~2.18 | Lower SCF |

> **SCF decreases as d/D increases.** Although larger holes produce higher absolute stresses at the boundary, nominal stress grows faster because of the reduced net cross-section, resulting in a lower Kt. This is consistent with classical elasticity theory.

### Mesh Sensitivity

- **h-convergence:** Refining element size near the hole edge improves stress resolution and stabilizes peak values
- **p-convergence:** Higher-order elements such as T6 and Q8 capture steep gradients without requiring excessive mesh density
- Fine mesh with a maximum size of 2 mm and minimum hole-edge size of 0.5 mm was sufficient to achieve mesh-independent results

## Tools and Software

| Tool | Purpose |
|------|---------|
| **ABAQUS 6.14-5** | FEA solver and pre/post-processing |
| **ABAQUS/Standard** | Static linear elastic solver |
| **Visualization Module** | Stress contour extraction (S11, von Mises) |

## Theoretical Background

For a plate with a central circular hole under uniaxial tension, classical elasticity theory, following Kirsch (1898), gives a theoretical SCF of **Kt = 3.0** for an infinitely wide plate. As the d/D ratio increases in a finite-width plate, this value deviates because of the reduced ligament area. Peterson stress concentration charts provide empirical corrections for finite widths, against which FEA results can be validated.

## Author

**Md Rabiul Hasan**  
Department of Building Engineering & Construction Management  
Rajshahi University of Engineering & Technology  
Mail: rabiul1812019@gmail.com
