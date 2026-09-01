---
title: "Spatiotemporal LULC Change & Sustainability Assessment of RUET"
description: "A GIS-based remote-sensing assessment of land-use and land-cover changes in the RUET region, analyzing vegetation decline, built-up expansion, water-body change, and ecological sustainability."
date: 2023-05-17
category: "GIS and Remote Sensing"
role: "Researcher"
technologies:
  - ArcGIS
  - Landsat 8 OLI
  - Google Earth
  - Remote Sensing
featuredImage: "images/projects/ruet-lulc-sustainability-assessment/featured.png"
---

## Overview

This project presents a **spatiotemporal assessment of Land Use-Land Cover (LULC) dynamics** in the **Rajshahi University of Engineering & Technology (RUET)** region, comparing land cover between **2013 and 2023** using GIS-based remote-sensing techniques.

Key findings include:

- A **10.05% decline** in vegetation cover
- A **4.65% increase** in built-up area
- A **5.39% increase** in water bodies
- A reduction in the green-to-built-up ratio from **2.19 to 1.63**, representing approximately 25% lower ecological dominance

> The study emphasizes the need for strategic land-management interventions to mitigate ecological degradation and support sustainable development.

## Study Area

The study focuses on the **RUET region**, a peri-urban institutional area where land transformation occurs in fragmented and spatially heterogeneous patterns.

![Satellite image of the RUET study area](/images/projects/ruet-lulc-sustainability-assessment/study_area_satellite.png)

## Methodology

The analysis follows an integrated framework combining quantitative, spatial, and graphical analysis.

![Methodology framework for the LULC analysis](/images/projects/ruet-lulc-sustainability-assessment/methodology_framework.png)

| Stage | Description |
|-------|-------------|
| **Input Data** | Classified LULC maps for 2013 and 2023 |
| **Area Estimation** | Compute area for vegetation, built-up, and water-body classes |
| **Change Detection** | Calculate percentage increase or decrease per class |
| **Spatial Analysis** | Map conversion zones and spatial patterns |
| **Graphical Interpretation** | Pie charts, bar charts, and radar charts |
| **Indicator Assessment** | Green-to-built-up ratio and ecological-balance metrics |

**Classification tool:** Maximum Likelihood Classifier in ArcGIS  
**Imagery source:** Landsat 8 OLI  
**Classes:** Vegetation, built-up area, and water body

## LULC Maps

### 2013

![LULC map for 2013](/images/projects/ruet-lulc-sustainability-assessment/lulc_map_2013.png)

### 2023

![LULC map for 2023](/images/projects/ruet-lulc-sustainability-assessment/lulc_map_2023.png)

## Results and Analysis

### LULC Distribution in 2023

| Class | Coverage |
|-------|----------|
| Vegetation | 58.20% |
| Built-up area | 35.80% |
| Water body | 5.99% |

![LULC distribution in 2023](/images/projects/ruet-lulc-sustainability-assessment/lulc_distribution_2023.png)

### Quantitative Change Analysis: 2013 to 2023

| Class | Earlier | 2023 | Change |
|-------|---------|------|--------|
| Vegetation | 68.25% | 58.20% | **-10.05%** |
| Built-up area | 31.15% | 35.80% | **+4.65%** |
| Water body | 0.60% | 5.99% | **+5.39%** |

![Comparative LULC change bar chart](/images/projects/ruet-lulc-sustainability-assessment/comparative_bar_chart.png)

> **Note:** The vegetation decline reflects active land conversion. The water-body increase, originating from a very low baseline of 0.60%, may reflect seasonal variability, improved classification resolution, or localized water accumulation.

### Spatial Transformation Dynamics

Land transformation is **not uniformly distributed**. It is concentrated in specific zones characterized by:

- Clustering of built-up expansion in previously vegetated regions
- Fragmentation of continuous vegetation patches
- Emergence of small and scattered water bodies

![Spatial change map](/images/projects/ruet-lulc-sustainability-assessment/spatial_change_map.png)

### Ecological Balance Assessment

The **green-to-built-up ratio** decreased from **2.19 to 1.63**, representing an approximately 25% reduction in vegetation's ecological dominance.

![Green-to-built-up ratio](/images/projects/ruet-lulc-sustainability-assessment/green_builtup_ratio.png)

Environmental implications include:

- Reduced capacity for carbon sequestration
- Increased impervious surface area
- Higher susceptibility to urban heat-island effects

### Integrated Multi-Indicator Radar Analysis

![Integrated multi-indicator radar chart](/images/projects/ruet-lulc-sustainability-assessment/radar_chart.png)

The radar chart confirms a structural shift in the LULC system, with contraction of vegetation dominance, expansion of the built-up footprint, and a relative increase in water representation.

## Accuracy Assessment

Classification accuracy was validated using confusion matrices with 150 sample points, with 50 points per class.

### 2015 Classification: Landsat 8 OLI

| | Vegetation | Built-up | Water body | Row total | User's accuracy |
|---|---|---|---|---|---|
| **Vegetation** | 44 | 4 | 2 | 50 | 88.00% |
| **Built-up** | 3 | 43 | 2 | 48 | 89.58% |
| **Water body** | 1 | 2 | 49 | 52 | 94.23% |
| **Producer's accuracy** | 91.67% | 87.76% | 92.45% | | |

| Metric | Value |
|--------|-------|
| Overall accuracy | **90.67%** |
| Kappa coefficient | **0.86** |
| Correctly classified | 136 / 150 |

### 2025 Classification: Landsat 8 OLI

| | Vegetation | Built-up | Water body | Row total | User's accuracy |
|---|---|---|---|---|---|
| **Vegetation** | 46 | 3 | 1 | 50 | 92.00% |
| **Built-up** | 2 | 45 | 2 | 49 | 91.84% |
| **Water body** | 1 | 1 | 49 | 51 | 96.08% |
| **Producer's accuracy** | 93.88% | 91.84% | 94.23% | | |

| Metric | Value |
|--------|-------|
| Overall accuracy | **93.33%** |
| Kappa coefficient | **0.90** |
| Correctly classified | 140 / 150 |

> A Kappa coefficient of 0.80 or higher indicates strong classification agreement (Landis & Koch, 1977).

## Sustainability Perspective and Recommendations

The results indicate a shift toward **unsustainable land-transformation trends**. The decreasing ecological ratio, coupled with spatial fragmentation, suggests declining environmental resilience.

Recommended interventions:

- Implement land-use zoning policies to control expansion
- Preserve and reconnect fragmented vegetation patches
- Develop integrated water-management systems
- Introduce green infrastructure such as urban forestry and green roofs
- Promote sustainable institutional-development planning

## Conclusion

The RUET region is at a **critical transitional stage**. Vegetation remains dominant but is declining steadily, while built-up area expands progressively. The spatial concentration and fragmentation of these changes amplify their environmental impact beyond what area percentages alone suggest.

Timely planning interventions can prevent long-term environmental degradation and guide the region toward sustainable development.

## Tools and Technologies

| Tool | Purpose |
|------|---------|
| ArcGIS | Supervised classification using the Maximum Likelihood method |
| Landsat 8 OLI | Multispectral satellite imagery |
| Google Earth | Reference imagery for training samples |
| Field verification | Ground truth for sample validation |
