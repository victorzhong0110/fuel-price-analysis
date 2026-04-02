# Global & Asia Fuel Price Analysis

A comprehensive data analysis project covering **60+ countries** across **9 world regions** using **6 datasets** spanning **2015–2026**.

The project produces 12 publication-quality charts and a 13-slide PowerPoint presentation covering global price distribution, time-series trends, Asia deep-dive analytics, and fuel tax/policy comparisons.

---

## Project Structure

```
fuel-price-analysis/
├── data/                          # Raw CSV datasets (6 files)
│   ├── global_fuel_prices.csv     # 60 countries — gasoline, diesel, local prices
│   ├── asia_fuel_prices_detailed.csv  # 22 Asian countries — income, EV, CO2, subsidy
│   ├── price_trend_monthly.csv    # Monthly prices 2015–2026 for 10 countries
│   ├── crude_oil_annual.csv       # Brent & WTI annual averages 2015–2026
│   ├── fuel_tax_comparison.csv    # Tax structure for 30 countries
│   └── asia_subsidy_tracker.csv   # Subsidy type, cost, GDP share for Asia
├── src/
│   ├── analysis.py                # Python: preprocessing + EDA + stats + charts
│   └── build_ppt.js               # Node.js: builds the 13-slide PowerPoint
├── outputs/                       # Generated files (gitignored, created at runtime)
│   ├── fig1_global_price_landscape.png
│   ├── fig2_time_series.png
│   ├── fig3_asia_deep_dive.png
│   ├── fig4_tax_policy.png
│   └── fuel_price_analysis.pptx
├── requirements.txt
├── package.json
└── .gitignore
```

---

## Quick Start

### 1. Clone the repository

```bash
git clone https://github.com/<your-username>/fuel-price-analysis.git
cd fuel-price-analysis
```

### 2. Set up Python environment

```bash
python3 -m venv venv
source venv/bin/activate        # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

### 3. Run the analysis (generates 4 chart PNGs)

```bash
python src/analysis.py
```

### 4. Build the PowerPoint (requires the 4 PNGs from Step 3)

```bash
npm install
npm run build-ppt
```

All outputs are saved to the `outputs/` directory.

---

## Analysis Pipeline

### Step 1 — Data Loading & Preprocessing
- Loads all 6 CSV files with typed date parsing
- Detects and reports missing values per dataset
- Fills base-period NaN values (MoM/YoY change columns) with 0
- Engineers 4 new features:
  - `price_spread` — gasoline minus diesel absolute difference
  - `liters_per_income` — monthly wage divided by gasoline price
  - `effective_tax_rate` — total tax amount divided by retail price
  - `brent_3yr_avg` — 3-year rolling mean of Brent crude

### Step 2 — Exploratory Data Analysis
- Global gasoline price descriptive statistics (min, max, mean, std, quartiles)
- Regional average rankings for gasoline and diesel
- Subsidised vs non-subsidised country price comparison
- 7×7 correlation matrix for key Asia variables
- Brent crude annual stats with key geopolitical events

### Step 3 — Statistical Analysis

| Test | Variables | Result |
|------|-----------|--------|
| Welch t-test | High-tax vs Low-tax gasoline price | t=3.715, p=0.005 ✓ |
| Pearson r | Oil import dependency ~ gasoline price | r=0.677, p=0.001 ✓ |
| Pearson r | Brent crude ~ pump price (per country) | r > 0.98 all countries |

### Step 4 — Data Visualization (12 charts, 4 figures)

| Figure | Charts | Description |
|--------|--------|-------------|
| Fig 1 | 6 | Top/bottom countries, regional box plot, gas vs diesel scatter, grouped bar, spread histogram, KDE |
| Fig 2 | 4 | Monthly trend lines, Brent annual + 3-yr MA, YoY heatmap, Brent waterfall |
| Fig 3 | 6 | Income-price bubble, affordability bar, import dependency regression, EV adoption, subsidy cost, fuel burden |
| Fig 4 | 4 | Stacked tax bar, effective tax rate scatter, carbon tax histogram, regional heatmap |

---

## Key Findings

1. **Global price spread is extreme** — Netherlands ($2.10/L) vs Venezuela ($0.02/L). Standard deviation of $0.50 signals high policy-driven divergence.

2. **Asia subsidies reduce prices by ~26%** — 9 of 22 Asian countries still subsidise fuel, averaging $0.88/L vs $1.18/L for non-subsidised countries.

3. **Crude oil shocks transmit immediately** — Brent crude correlates with pump gasoline at r > 0.98 across all 10 tracked countries; 2022 Ukraine war drove prices to a $100.93/bbl peak.

4. **Europe taxes fuel most heavily** — Average gasoline tax exceeds 55% in Europe vs under 10% in the Middle East. Carbon-tax countries price fuel $0.78/L higher on average (statistically significant, p < 0.05).

5. **Affordability diverges sharply by income** — Low-income countries (Afghanistan 35%, Timor-Leste 30%) spend a critical share of daily wages on fuel; high-income countries like Singapore and Japan stay below 5% despite higher absolute prices.

---

## Dataset Overview

| File | Rows | Countries | Key Columns |
|------|------|-----------|-------------|
| `global_fuel_prices.csv` | 60 | 60 | gasoline_usd_per_liter, diesel_usd_per_liter, region |
| `asia_fuel_prices_detailed.csv` | 22 | 22 | avg_monthly_income_usd, ev_adoption_pct, co2_transport_mt |
| `price_trend_monthly.csv` | 1350 | 10 | date, brent_crude_usd_bbl, yoy_change_pct |
| `crude_oil_annual.csv` | 12 | — | brent_avg_usd_bbl, wti_avg_usd_bbl, key_event |
| `fuel_tax_comparison.csv` | 30 | 30 | gasoline_tax_pct, excise_usd_per_liter, carbon_tax_active |
| `asia_subsidy_tracker.csv` | 22 | 22 | subsidy_type, annual_subsidy_cost_bn_usd, subsidy_pct_gdp |

---

## Requirements

### Python
- Python 3.9+
- numpy, pandas, matplotlib, seaborn, scipy (see `requirements.txt`)

### Node.js (for PPT generation only)
- Node.js 16+
- pptxgenjs 4.x (installed via `npm install`)

---

## License

MIT License — see [LICENSE](LICENSE) for details.
