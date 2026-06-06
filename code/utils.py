import pandas as pd
import numpy as np
from pathlib import Path

PROJECT_ROOT = Path(__file__).resolve().parents[1]
DATA_RAW = PROJECT_ROOT / "data" / "raw"
DATA_INTERIM = PROJECT_ROOT / "data" / "interim"
DATA_PROCESSED = PROJECT_ROOT / "data" / "processed"
OUTPUT_FIGURES = PROJECT_ROOT / "output" / "figures"
OUTPUT_TABLES = PROJECT_ROOT / "output" / "tables"
OUTPUT_MODELS = PROJECT_ROOT / "output" / "models"


def print_diagnostics(df: pd.DataFrame, name: str, geoid_col: str | None = None) -> None:
    print(f"\n--- {name} ---")
    print(f"Rows: {len(df):,}")
    print(f"Columns: {df.shape[1]:,}")
    if geoid_col and geoid_col in df.columns:
        print(f"Unique {geoid_col}: {df[geoid_col].nunique():,}")
        print(f"Missing {geoid_col}: {df[geoid_col].isna().sum():,}")
        print(f"Duplicate {geoid_col}: {df[geoid_col].duplicated().sum():,}")
    print("\nMissing values (top 15):")
    print(df.isna().sum().sort_values(ascending=False).head(15))


def make_geoid(state, county, tract) -> pd.Series:
    return (
        pd.Series(state).astype(str).str.zfill(2)
        + pd.Series(county).astype(str).str.zfill(3)
        + pd.Series(tract).astype(str).str.zfill(6)
    )