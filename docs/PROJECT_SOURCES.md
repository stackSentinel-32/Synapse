# Project source review

Stage 04 used the repositories’ `main` branches pinned to the commits below. This was a read-only review of repository structure, selected source files, dependency declarations and existing evaluation artifacts. Results are repository-reported unless a recalculation from an aggregate table is stated.

| Project and pinned revision | Main evidence inspected | Results, context and limits |
| --- | --- | --- |
| [LifeCheck AI · `42437de3`](https://github.com/stackSentinel-32/LifeCheckAi/tree/42437de32fc506f11889c344de443a06b31e4bf9) | `V3_REVIEW.md`, water route, `app/utils/domestic_water_rules.py` under the backend, feature-store builder, v3 benchmark, metrics JSON and water regression tests | 108,511 historical samples and 20,127 borewells are reported build counts. The dataset was not independently recounted. Spatial pH MAE moved from 0.32492 to 0.32000. Conformal candidates stayed experimental. |
| [Nexvanta · `e95d6d05`](https://github.com/stackSentinel-32/Nexvanta/tree/e95d6d0563830d187ce78c285662d1c5c92e0f9e) | `src/optimization.py`, `src/risk.py`, `src/recommendation.py`, `src/forecasting.py`, `src/simulator.py`, `src/evaluation.py`, `artifacts/evaluation/comprehensive/summary.json`, frontend manifest and tests | 72 main and 13 ablation simulations, six policies, four scenarios. In normal demand, inventory led V2 in mean profit (2,154.94 vs 2,150.91 synthetic units). The documented demo did not respond during the availability check. |
| [lncSignal-AD · `e65b402f`](https://github.com/stackSentinel-32/lncRNA-Alzheimers-Biomarkers/tree/e65b402f60b0a1cdea0579d9526718572d9a3734) | `docs/PROJECT_ARCHITECTURE.md`, `docs/PROJECT_PORTFOLIO.md`, stage 11–13 reports, `scripts/13_brain_coexpression.py`, `scripts/biology/functional_enrichment.py`, `docs/ml_modeling_report.md`, `docs/FINAL_PROJECT_STATUS.md`, `manuscript/manuscript.md` and requirements | 1,593 source profiles versus 273 discovery ML profiles. 1,067 of 2,157 valid postmortem brain tests at 5% FDR. Internal ROC-AUC 0.7017 from chip-separated folds. Prespecified blood replication failed and independent external validation remains blocked. |
| [Retentra · `234f3d14`](https://github.com/stackSentinel-32/Retentra/tree/234f3d14e58f282d1239dfd050b41e6ee49c0026) | `README.md`, `pyproject.toml`, `reports/audit/audit_report.md`, `reports/metrics/test_report.json`, `src/telecom_poc/holdout.py`, `src/telecom_poc/holdout_metrics.py`, `tests/test_holdout.py`, `tests/test_features.py` | Matches the exact repository URL supplied by the owner. On the 20,000-row frozen holdout, XGBoost ROC-AUC was 0.6482 and logistic regression 0.6113. Campaign figures are projections. The archive classifies Retentra as AI / ML. |
| [MediGuide · `6f897e65`](https://github.com/stackSentinel-32/MediGuide/tree/6f897e65bed5bff0b6d3cf789516c255a9872c6b) | `server/docs/jobs.py`, `server/docs/vector.py`, `server/docs/routes.py`, `server/chat/chat_query.py`, `server/chat/routes.py`, `server/providers.py`, `server/benchmark_reports.py` and server requirements | Median 533 ms to 33 ms for the next nine of ten five-page text PDFs. Local in-process benchmark with real indexing and deterministic service substitutes. Clinical accuracy and live-provider latency remain unverified. |
| [VariantScout · `d8e2f044`](https://github.com/stackSentinel-32/variantScout/tree/d8e2f0445677c62b57f9bbaf90647a40a37ffc01) | `src/msa.py`, `src/esm.py`, `src/structure.py`, `src/baseline.py`, `src/evaluate.py`, `src/benchmark_run.py`, `results/tables/loo_metrics.csv` and requirements | Aggregate Ridge table reproduces 20 held-out rows, 89.0% top-ten functional precision and 63.71% random expectation. Leave-one-protein-out retrospective evaluation. |
| [FragmentFuse · `3336b05e`](https://github.com/stackSentinel-32/fragment-fuse/tree/3336b05ebe87c97d7b3e6ad6df004a036b594aa3) | `PROBLEM_STATEMENT.md`, the preprocessing, pipeline, features, training, prediction, reranking and evaluation modules under `code/business_entity_resolution/src/`, and module requirements | Code implements blocking, pairwise scoring and validation threshold selection for per-entity macro F0.5. Competition placement and numerical validation results remain unverified. |
| [DeepMedAlign · `f262d280`](https://github.com/stackSentinel-32/DeepMedAlign/tree/f262d280f45dcace51e909ea8ad9dd22c8c59c82) | `docs/Methodology_and_Results.md`, `docs/r1/Project_Report.md`, `configs/train_config.yaml`, `src/classical_reg.py`, `src/losses.py`, `src/metrics.py`, training and evaluation scripts, `results/figures/qc_dashboard.png` | Reported v1 Dice 0.965 ± 0.006 and HD95 1.22 mm; v2 Dice 0.9953 ± 0.0025 and HD95 0.00 ± 0.00 mm on 36 mask-evaluable subjects. Around 50 ms is a reported GPU inference estimate. The figure shows 180 rigid/affine and 125 B-spline cases, so matched-cohort superiority remains unverified. |
| [FraudStream · `8e6e2ac2`](https://github.com/stackSentinel-32/fraud-stream/tree/8e6e2ac2cb3637a0a3e5fbd11d9503cd4c8d6220) | `model/train.py`, `producer/producer.py`, `consumer/consumer.py`, `api/main.py`, `dashboard/dashboard.py`, `loadtest/locustfile.py`, `docker-compose.yml` and requirements | Synthetic PaySim replay. The training and load-test scripts are available. Matching benchmark artifacts and current AWS uptime remain unverified. |
| [Movie Search & Recommendation System · `9b92e916`](https://github.com/stackSentinel-32/movie_search_and_recommendation_sytem/tree/9b92e9169bea1c5525bb44bb7602e2d8c999fd74) | `README.md`, `recommend.ipynb`, `src/app.py`, `requirements.txt` | Notebook and app support content-based cosine ranking. No measured recommendation quality or live deployment claim. |
| [Crop Yield Prediction · `6fc7d1a3`](https://github.com/stackSentinel-32/crop_yeild/tree/6fc7d1a3cb39ab484808aecc0edbb465b1afab9d) | `README.md`, `data.ipynb`, `src/app.py`, `requirements.txt` | The form uses six recorded inputs. Notebook R² is about 0.9353 for the decision tree on an 80/20 random row split. The article describes the split and metric while leaving geographic, future-year and deployment accuracy unverified. |
| SmartSweep · Semester 5 report | Private owner-provided report, §§ 5–6 and 10, Figure 2 and Table 7 | Nested five-fold evaluation on 751 photographs reports 84.8% ± 2.0% accuracy and macro F1 0.848. Electrical signatures were simulated. Prototype integration, firmware, server, app and YOLO-based localization were planned. The source report and repository are not published here. |

Case-study metric links point to revision-pinned sources. The four approved previews are reused with captions and intrinsic dimensions. Other figures are original system flows. No restricted datasets or patient records were copied.


## Project cover attribution

The DeepMedAlign cover crops four panels from the same VoxelMorph v2 example in the [verified registration figures](https://github.com/stackSentinel-32/DeepMedAlign/tree/f262d280f45dcace51e909ea8ad9dd22c8c59c82/results/figures). The figure uses the [SynthRAD2023 dataset by Thummerer et al.](https://doi.org/10.5281/zenodo.7260705), licensed [CC BY-NC 4.0](https://creativecommons.org/licenses/by-nc/4.0/). The cover crops and resizes the original panels and adds modality labels. The visible subject code and source metadata are omitted.

The LifeCheck AI cover illustrates the documented regional monitoring, groundwater quality forecast and empirical uncertainty interval. VariantScout illustrates the verified conservation, ESM-2 and structural inputs to mutation ranking.


## Stage 10 source updates

- [LifeCheck AI at ad29dc64](https://github.com/stackSentinel-32/LifeCheckAi/blob/ad29dc64bde7935305e3afdb310e869c76a4be5d/README.md) retains the groundwater build counts, Parquet index, LightGBM-based forecasting, empirical intervals, and BIS assessment. The [earlier Random Forest implementation](https://github.com/stackSentinel-32/LifeCheckAi/commit/fc9a141df77f71eb58bb2bc9d67b3b25a3850eba) classifies water quality. An [earlier AQI bias model](https://github.com/stackSentinel-32/LifeCheckAi/commit/5191768b93d7957ed94fcaf630b2acf524753eeb) used LightGBM. The CPCB station-count and linear 48-hour forecast wording was not carried into the site.
- The DeepMedAlign dates come from the supplied résumés. Contribution and team status come from the owner's refinement notes. Its primary technical evidence remains the pinned repository, including distinct cohorts for classical methods and the learned model.
- The NPTEL certificate shows completion of Data Analytics with Python, IIT Roorkee, January–April 2026. The [CodeChef](https://www.codechef.com/users/codo_demono) and [Codeforces](https://codeforces.com/profile/optimus_sm_08) profiles were checked on 17 December 2026.


## Stage 11 live demo checks — 17 December 2026

| Project | Published endpoint | Browser observation |
| --- | --- | --- |
| LifeCheck AI | [Vercel groundwater dashboard](https://life-check-ai.vercel.app/water) | Delhi borewell data, groundwater chemistry and the one-year outlook loaded after a slow start. |
| Nexvanta | [Railway dashboard](https://stockrescue-production.up.railway.app/) | Opened Inventory Intelligence and confirmed the 100-SKU ledger populated. |
| FraudStream | [README deployment section](https://github.com/stackSentinel-32/fraud-stream#readme) | EC2 served the Streamlit dashboard, which raised a formatting error while rendering missing fraud metrics. |
| VariantScout | [Streamlit demo](https://variantscout-evmbwb674abwont6x3udqx.streamlit.app/) | Streamlit displayed its sleep screen. |
| Movie Search & Recommendation System | [Streamlit demo](https://piyush-sm-08-movie-search-and-recommendation-syte-srcapp-fq9f66.streamlit.app/) | Streamlit displayed its sleep screen. |
| Crop Yield Prediction | [Streamlit demo](https://cropyeild-t5vtrk7vu3dsdq7luzt6sb.streamlit.app/) | Streamlit displayed its sleep screen. |

The Live demo action appears for the two usable applications. MediGuide documents a [local walkthrough](https://github.com/stackSentinel-32/MediGuide#readme). The Chrome checks left external service state as found.


## Stage 13 external links — 18 December 2026

All 11 project GitHub repositories and the linked HawkEye repository resolved. The Nexvanta inventory ledger loaded in Chrome. LifeCheck AI served the groundwater dashboard and retained the slower-loading caveat from Stage 11. The portfolio’s approved PDF and published Flipkart certificate excerpt were served with their expected file types. The existing email action uses the approved mailto address.

Instagram, GitHub, X, Kaggle, CodeChef, the ProteinGym paper, and the retrieval-augmented generation paper resolved. Crossref confirmed the VoxelMorph DOI record while IEEE limited automated content access. LinkedIn and Codeforces blocked the automated requests. Their existing links remain available for manual use.
