---
title: "Flood Spillover Prediction Using Spatial Lag Model (SLM) and Spatial Error Model (SEM)"
description: "A spatial econometric analysis of flood prediction and indirect spillover effects between weather stations across Bangladesh."
date: 2025-04-15
category: "Spatial Analysis and Data Science"
role: "Researcher"
technologies:
  - Spatial Lag Model (SLM)
  - Spatial Error Model (SEM)
  - Python
  - Jupyter Notebook
  - Spatial Econometrics
featuredImage: "images/projects/flood-spillover-prediction/featured.png"
---

## Overview

This project analyzes flood spillovers in Bangladesh using the **Spatial Lag Model (SLM)** and **Spatial Error Model (SEM)**. The analysis uses meteorological features and weather-station information across different time periods to study both direct flood predictions and indirect spillover effects between neighboring stations.

## Dataset

The dataset includes the following features:

- **Station_Names:** Identifier for weather stations
- **Year:** Year of the recorded data
- **Month:** Month of the recorded data
- **Rainfall (mm):** Recorded rainfall amount
- **Relative_Humidity (%):** Relative humidity percentage
- **Wind_Speed (m/s):** Recorded wind speed
- **Cloud_Coverage (okta):** Cloud coverage measured in oktas
- **Bright_Sunshine (hours):** Duration of bright sunshine
- **Station_Number:** Numeric station identifier
- **X_COR and Y_COR:** Coordinates used for spatial analysis
- **LATITUDE and LONGITUDE:** Geographic station coordinates
- **ALT (m):** Station altitude
- **Period:** Data-recording period
- **Flood? (binary):** Flood occurrence indicator
- **Temp_Range (C):** Recorded temperature range

## Data Source

The dataset was obtained from another GitHub repository. The source dataset should be cited as follows:

> Gauhar, N., Das, S., & Moury, K. S. (2021). Prediction of flood in Bangladesh using k-nearest neighbors algorithm. In *2021 2nd International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST)* (pp. 357-361). IEEE.

## Project Files

- **Flood_spillover.ipynb:** Main Jupyter Notebook for flood prediction and spillover analysis using SLM and SEM. It includes data preprocessing, spatial analysis, and model evaluation.
- **Data:** Dataset used for the analysis.
- **ShapeFiles:** Shapefiles used for mapping and spatial analysis.
- **README.md:** Project documentation.

## Methodology

This project applies spatial econometrics to predict flood occurrences and analyze spillover effects.

### Spatial Lag Model (SLM)

The SLM captures spatial dependency in flood occurrences. It models how flood risk at one station can be influenced by conditions at neighboring stations.

### Spatial Error Model (SEM)

The SEM models spatial dependence in the error terms, helping account for unobserved factors shared across neighboring stations.

Both models are compared for performance, and stations that are more vulnerable to spillover effects are identified through spatial analysis.

## Results

The spatial models reveal significant spillover effects, with some stations showing higher indirect flood risks based on the conditions of their neighbors. The temporal component is also examined to understand how flood risks evolve across different regions and time periods.

## Key Contributions

- Applied spatial econometric models to flood prediction in Bangladesh
- Distinguished direct flood risk from indirect neighboring-station effects
- Compared Spatial Lag Model and Spatial Error Model behavior
- Incorporated meteorological, temporal, and geographic station features
- Identified stations that are more exposed to flood spillover effects

## Citation

If you use this project or its dataset in your research, cite the original dataset source:

> Gauhar, N., Das, S., & Moury, K. S. (2021). Prediction of flood in Bangladesh using k-nearest neighbors algorithm. In *2021 2nd International Conference on Robotics, Electrical and Signal Processing Techniques (ICREST)* (pp. 357-361). IEEE.

## License

This project is licensed under the MIT License. See the project repository's `LICENSE` file for details.
