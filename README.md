# Supermarket Access Across U.S. Census Tracts

## Research Question

To what extent do income, car access, and demographic composition predict low supermarket accessibility across U.S. census tracts?

## Project Overview

This project analyzes tract-level supermarket access across the United States using the USDA Food Access Research Atlas and American Community Survey (ACS) data. The goal is to evaluate whether low supermarket access is primarily associated with tract income or whether transportation access and demographic composition are more informative predictors.

The workflow combines descriptive analysis with two predictive models:

- a logistic regression model
- a decision tree classifier

The repository is organized as a sequence of numbered Jupyter notebooks that should be run in order.

---

## Repository Structure

```text
supermarket_access_project/
  README.md
  code/
    00_pull_usda.ipynb
    01_pull_acs.ipynb
    02_clean_merge.ipynb
    03_feature_build.ipynb
    04_eda.ipynb
    05_model_logit.ipynb
    06_model_tree.ipynb
    07_interpret_compare.ipynb
    utils.py
  data/
    raw/
      usda/
      acs/
    interim/
    processed/
  output/
    figures/
    tables/
    models/
```
---
## Data Sources

### `00_pull_usda.ipynb`
**Input:** USDA Food Access Research Atlas 2019  
**Purpose:** Load the USDA dataset, select tract-level supermarket access variables, and save a reduced USDA file for analysis.  
**Output:** `data/interim/usda_selected.csv`

### `01_pull_acs.ipynb`
**Input:** U.S. Census API (ACS 2019 5-year)  
**Purpose:** Pull tract-level ACS variables state by state, construct tract GEOIDs, print diagnostics, and save a reduced ACS file.  
**Output:** `data/interim/acs_selected.csv`

### `02_clean_merge.ipynb`
**Input:**  
- `data/interim/usda_selected.csv`  
- `data/interim/acs_selected.csv`  

**Purpose:** Standardize tract GEOIDs, print diagnostics before merge, merge USDA and ACS tract-level data, and print diagnostics after merge.  
**Output:** `data/processed/tract_merged.csv`

### `03_feature_build.ipynb`
**Input:** `data/processed/tract_merged.csv`  
**Purpose:** Build final analysis variables, including low-access outcome, log income, no-vehicle share, and tract demographic composition. Clean invalid rows and save final modeling data.  
**Output:** `data/processed/tract_modeling_data.csv`

### `04_eda.ipynb`
**Input:** `data/processed/tract_modeling_data.csv`  
**Purpose:** Create summary statistics and exploratory figures describing the distribution of low supermarket access and the main predictors.  
**Outputs:**  
- `output/tables/summary_stats.csv`  
- `output/tables/correlation_matrix.csv`  
- `output/figures/outcome_bar.png`  
- `output/figures/income_hist.png`  
- `output/figures/no_vehicle_hist.png`  
- `output/figures/low_access_by_income_quintile.png`  
- `output/figures/low_access_vs_no_vehicle.png`

### `05_model_logit.ipynb`
**Input:** `data/processed/tract_modeling_data.csv`  
**Purpose:** Fit a logistic regression model predicting low supermarket access from income, vehicle access, and demographic composition. Save coefficient and odds-ratio outputs.  
**Outputs:**  
- `output/tables/logit_results.csv`  
- `output/tables/logit_odds_ratios.csv`  
- `output/tables/logit_example_predictions.csv`  
- `output/figures/logit_odds_ratios.png`

### `06_model_tree.ipynb`
**Input:** `data/processed/tract_modeling_data.csv`  
**Purpose:** Fit a decision tree classifier predicting low supermarket access, evaluate performance, compute feature importance, and save a tree visualization.  
**Outputs:**  
- `output/tables/tree_metrics.csv`  
- `output/tables/tree_feature_importance.csv`  
- `output/figures/decision_tree_plot.png`

### `07_interpret_compare.ipynb`
**Input:**  
- `output/tables/logit_odds_ratios.csv`  
- `output/tables/tree_feature_importance.csv`  
- `output/tables/tree_metrics.csv`  
- `data/processed/tract_modeling_data.csv`  

**Purpose:** Compare the logistic regression and decision tree results, summarize the main findings, and produce final interpretation outputs for the paper and website.  
**Outputs:**  
- `output/tables/model_comparison.csv`  
- `output/tables/main_findings.csv`  
- `output/figures/tree_feature_importance_bar.png`

---

## Key Variables

### Outcome
- `low_access`: tract indicator for low supermarket access, based on USDA `LA1and10`

### Main Predictors
- `log_median_income`: logged median household income
- `pct_no_vehicle`: share of households with no vehicle available
- `pct_black_nh`: share of tract population that is non-Hispanic Black
- `pct_hispanic`: share of tract population that is Hispanic

Additional descriptive variables were also retained in the processed modeling file.

---

## Main Findings

- About 37.9% of tracts in the analysis sample are classified as low access.
- In the logistic regression model, tract income is not statistically significant once transportation access and demographic composition are included.
- The no-vehicle share variable has the strongest role in the decision tree model by a wide margin.
- The logistic regression suggests that non-Hispanic Black population share is positively associated with low access, while Hispanic share is negatively associated with low access.
- Taken together, the models suggest that transportation access and tract composition are more informative than tract income alone.
---

## Key Outputs

### Tables
- `summary_stats.csv`
- `correlation_matrix.csv`
- `logit_results.csv`
- `logit_odds_ratios.csv`
- `logit_example_predictions.csv`
- `tree_metrics.csv`
- `tree_feature_importance.csv`
- `model_comparison.csv`
- `main_findings.csv`

### Figures
- `outcome_bar.png`
- `income_hist.png`
- `no_vehicle_hist.png`
- `low_access_by_income_quintile.png`
- `low_access_vs_no_vehicle.png`
- `logit_odds_ratios.png`
- `decision_tree_plot.png`
- `tree_feature_importance_bar.png`

---

## Reproducibility Notes

- Run all notebooks in numerical order from `00` through `07`.
- All filenames use underscores and contain no spaces.
- Diagnostics are printed before and after the USDA-ACS merge in `02_clean_merge.ipynb`.
- Helper functions are stored in `code/utils.py`.
- The `output/models/` folder is included for completeness, though model results in this project are primarily saved as tables and figures.
- Raw source files are not fully stored in the GitHub repository to keep the repository lightweight. The code documents the original USDA and ACS data sources, and processed analysis files are included in the repository.

---

## Software

This project was built in Python using Jupyter notebooks. Main packages include:

- `pandas`
- `numpy`
- `matplotlib`
- `statsmodels`
- `scikit-learn`

---

## Short Takeaway

Across U.S. census tracts, low supermarket access is not well explained by tract income alone once transportation access and demographic composition are included. The decision tree and logistic regression both suggest that transportation access, especially no-vehicle share, plays a more important role than raw income by itself.