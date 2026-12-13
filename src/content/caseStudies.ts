import type { CaseStudy } from './caseStudyTypes'
import type { ProjectSlug } from './projects'

export const caseStudies: Partial<Record<ProjectSlug, CaseStudy>> = {
  "lifecheck-ai": {
    "revision": "42437de32fc506f11889c344de443a06b31e4bf9",
    "evidenceNote": "Regional groundwater estimates describe monitoring locations and model uncertainty. Household drinking-water decisions require a sample from the household supply.",
    "flow": [
      "Historical monitoring",
      "Spatial feature store",
      "Forecast and interval",
      "BIS assessment",
      "Regional dashboard"
    ],
    "metrics": [
      {
        "label": "Historical samples",
        "value": "108,511",
        "context": "CGWB records reported for the offline feature-store build.",
        "limitation": "Historical records include repeated measurements. They are separate from the indexed borewell count.",
        "sourcePath": "README.md"
      },
      {
        "label": "Indexed borewells",
        "value": "20,127",
        "context": "Reported borewell index assembled from those records, with groundwater-level and spatial context.",
        "limitation": "Index coverage varies by region and measured parameter.",
        "sourcePath": "README.md"
      },
      {
        "label": "Spatial pH MAE",
        "value": "0.32000",
        "context": "Promoted v3 pH forecast on the recorded spatial evaluation, compared with 0.32492 for the previous forecast.",
        "limitation": "This comparison covers pH; the v3 review retained earlier forecasts for the other targets.",
        "sourcePath": "V3_REVIEW.md"
      }
    ],
    "sections": [
      {
        "heading": "From measurements to regional features",
        "paragraphs": [
          "Groundwater measurements come from stations with uneven sampling histories. The offline build cleans the records into a Parquet index, associates stations with aquifer polygons, and adds groundwater-level features from nearby wells or district context. Spatial lookup then gives the API a regional basis for places without a recent station reading."
        ]
      },
      {
        "heading": "Forecasting and assessment",
        "paragraphs": [
          "The pH path predicts a change from the last observed value when local history exists. A separate model estimates pH where station history is unavailable. Empirical residual intervals communicate forecast spread. The experimental conformal alternatives were wider on the recorded comparison, so the active service kept the empirical bands.",
          "A deterministic rules layer checks estimates against documented BIS thresholds and lists critical tests that are missing. This keeps the forecast, the threshold assessment and the available measurements traceable to separate steps."
        ]
      },
      {
        "heading": "Beyond groundwater",
        "paragraphs": [
          "The same site includes outdoor risk, air quality, maps and alerts. The groundwater output cannot establish the safety of an individual household supply, particularly where microbiological or other critical measurements are absent."
        ]
      }
    ],
    "sources": [
      {
        "label": "Feature-store builder",
        "path": "lifecheckai/backend/scripts/build_pan_india_water_store.py"
      },
      {
        "label": "Spatial forecast and intervals",
        "path": "lifecheckai/backend/app/services/domestic_water_v3.py"
      },
      {
        "label": "BIS and household rules",
        "path": "lifecheckai/backend/app/utils/domestic_water_rules.py"
      },
      {
        "label": "Revision and model decisions",
        "path": "V3_REVIEW.md"
      }
    ]
  },
  "nexvanta": {
    "revision": "e95d6d0563830d187ce78c285662d1c5c92e0f9e",
    "evidenceNote": "All evaluation results below come from a synthetic SimPy workload.",
    "flow": [
      "Demand and stock",
      "Compatible packs",
      "Cascade risk",
      "Replenishment and quotas",
      "Matched simulation"
    ],
    "metrics": [
      {
        "label": "Main simulation runs",
        "value": "72",
        "context": "Six policies across four operating scenarios, each evaluated with three matched random seeds.",
        "limitation": "The scenario mixes and demand processes were simulated.",
        "sourcePath": "artifacts/evaluation/comprehensive/summary.json"
      },
      {
        "label": "Ablation runs",
        "value": "13",
        "context": "Additional synthetic runs under a shorter scoring window and a separate seed.",
        "limitation": "Ablations have narrower coverage than the main comparison.",
        "sourcePath": "artifacts/evaluation/comprehensive/summary.json"
      },
      {
        "label": "Normal-scenario mean profit",
        "value": "2,154.94 vs 2,150.91",
        "context": "Simulated currency units for the inventory heuristic and BARC V2, respectively, across the matched normal-scenario runs.",
        "limitation": "The inventory policy led this metric in this scenario. This is neither realized revenue nor evidence of a universal winner.",
        "sourcePath": "artifacts/evaluation/comprehensive/summary.json"
      }
    ],
    "sections": [
      {
        "heading": "Why substitutions can create stockouts",
        "paragraphs": [
          "An offer can save one order while consuming the stock that a later basket needs. The recommendation layer checks pack compatibility before an offer is considered, and the risk model estimates how demand propagation could affect remaining inventory."
        ]
      },
      {
        "heading": "What BARC optimizes",
        "paragraphs": [
          "The OR-Tools CP-SAT formulation coordinates replenishment and substitute quotas under inventory, service and budget constraints. BARC V1 is the first joint formulation. The experimental V2 adds representative-basket completion, a service floor with penalized slack, and a cascade-weighted redirection penalty. The simulator evaluates those paths alongside no substitution, similarity, inventory and greedy baselines."
        ]
      },
      {
        "heading": "Reading the comparison",
        "paragraphs": [
          "The main simulation covers normal demand, a demand surge, supplier disruption and perishable stock. Greedy had slightly higher mean profit than either optimizer in the demand-surge scenario, while similarity led mean profit for perishables. These are scenario-specific tradeoffs. The cascade accounting holds some stock movements fixed and does not isolate a causal substitution effect."
        ]
      }
    ],
    "sources": [
      {
        "label": "Complete evaluation summary",
        "path": "artifacts/evaluation/comprehensive/summary.json"
      },
      {
        "label": "Joint optimizer",
        "path": "src/optimization.py"
      },
      {
        "label": "Compatibility rules",
        "path": "src/recommendation.py"
      },
      {
        "label": "Simulation and evaluation",
        "path": "src/evaluation.py"
      },
      { "label": "Project README and documented demo", "path": "README.md" }
    ]
  },
  "lncsignal-ad": {
    "revision": "e65b402f60b0a1cdea0579d9526718572d9a3734",
    "evidenceNote": "This is a research analysis and manuscript. Blood replication missed its prespecified threshold, and independent external validation is blocked.",
    "metrics": [
      {
        "label": "Source expression profiles",
        "value": "1,593",
        "context": "Inventory across the study’s source cohorts. The discovery ML analysis used 273 eligible profiles.",
        "limitation": "The source inventory is larger than each analysis subset.",
        "sourcePath": "docs/PROJECT_PORTFOLIO.md"
      },
      {
        "label": "Significant brain associations",
        "value": "1,067",
        "context": "Of 2,157 valid fusiform-gyrus lncRNA gene tests, using 5% FDR after adjusting for age and sex.",
        "limitation": "Associations describe postmortem tissue; they are not validated blood biomarkers.",
        "sourcePath": "docs/stage11_differential_expression_report.md"
      },
      {
        "label": "Internal ROC-AUC",
        "value": "0.7017",
        "context": "Nested physical-chip-separated selection on 273 discovery blood profiles.",
        "limitation": "An internal discrimination estimate. External predictive performance and clinical calibration remain unknown.",
        "sourcePath": "docs/ml_modeling_report.md"
      }
    ],
    "sections": [
      {
        "heading": "Harmonizing incompatible assays",
        "paragraphs": [
          "The research separates blood microarray profiles from postmortem brain RNA sequencing. Blood probes are sequence-checked against a reference annotation, and comparisons across blood cohorts require an equivalent probe. The brain workflow uses indexed raw counts with PyDESeq2."
        ]
      },
      {
        "heading": "Expression and biological context",
        "paragraphs": [
          "The analysis estimates covariate-adjusted differences within cohorts. A separate brain co-expression analysis looks at partial correlations, followed by functional enrichment to put associated gene sets in context. Enrichment and co-expression support interpretation without establishing a mechanism."
        ]
      },
      {
        "heading": "Model evaluation and external limits",
        "paragraphs": [
          "Physical chips define the outer validation groups so samples from the same chip do not straddle a held-out fold. The reported score describes the selection procedure across folds, distinct from the downstream frozen forest. The external assay audit found unresolved normalization, quality, linkage and blinding requirements. The manuscript is a project artifact and has no publication claim here."
        ]
      }
    ],
    "sources": [
      {
        "label": "Analysis architecture",
        "path": "docs/PROJECT_ARCHITECTURE.md"
      },
      {
        "label": "Differential expression",
        "path": "docs/stage11_differential_expression_report.md"
      },
      {
        "label": "Co-expression",
        "path": "docs/stage12_coexpression_report.md"
      },
      {
        "label": "Functional enrichment",
        "path": "docs/stage13_functional_enrichment_report.md"
      },
      {
        "label": "Model evaluation",
        "path": "docs/ml_modeling_report.md"
      },
      {
        "label": "External validation status",
        "path": "docs/FINAL_PROJECT_STATUS.md"
      },
      {
        "label": "Project manuscript",
        "path": "manuscript/manuscript.md"
      }
    ]
  },
  "retentra": {
    "revision": "234f3d14e58f282d1239dfd050b41e6ee49c0026",
    "evidenceNote": "Campaign figures are conditional projections based on the selected policy and assumptions about intervention effects.",
    "flow": [
      "Integrity audit",
      "Development partition",
      "Churn models",
      "Policy selection",
      "Frozen holdout"
    ],
    "metrics": [
      {
        "label": "Holdout ROC-AUC",
        "value": "0.6482",
        "context": "XGBoost on the 20,000-row frozen evaluation table, compared with 0.6113 for logistic regression.",
        "limitation": "This is retrospective discrimination on the project holdout. It does not estimate campaign effectiveness.",
        "sourcePath": "reports/metrics/test_report.json"
      }
    ],
    "sections": [
      {
        "heading": "From churn scoring to a policy",
        "paragraphs": [
          "The workflow first audits and joins inputs, then freezes a holdout. Exploratory analysis, model comparison and policy selection use the development portion before the final test run. The campaign calculation considers the contact decision alongside assumptions about retention value and offer costs."
        ]
      },
      {
        "heading": "What the evidence can support",
        "paragraphs": [
          "The holdout report compares model discrimination and applies the selected policy under different prevalence and cost assumptions. The financial result is a conditional projection. A measured campaign lift would require intervention data, including who would have stayed without the offer."
        ]
      }
    ],
    "sources": [
      {
        "label": "Project milestones",
        "path": "README.md"
      },
      {
        "label": "Input integrity and split audit",
        "path": "reports/audit/audit_report.md"
      },
      {
        "label": "Holdout evaluation",
        "path": "reports/metrics/test_report.json"
      },
      {
        "label": "Reproducibility checks",
        "path": "tests/test_holdout.py"
      }
    ]
  },
  "mediguide": {
    "revision": "6f897e65bed5bff0b6d3cf789516c255a9872c6b",
    "flow": [
      "PDF upload",
      "Indexing worker",
      "Authorized retrieval",
      "Streamed answer",
      "Original page"
    ],
    "metrics": [
      {
        "label": "Median upload-to-searchable time",
        "value": "533 ms → 33 ms",
        "context": "Next nine of ten sequential five-page text PDFs in an in-process Windows 11 benchmark on an Intel Core i5-13450HX.",
        "limitation": "Real PDF extraction and Chroma writes, with a MongoDB substitute, deterministic embeddings and simulated model responses.",
        "sourcePath": "README.md"
      }
    ],
    "sections": [
      {
        "heading": "Separate indexing from summarization",
        "paragraphs": [
          "FastAPI records an upload and queues work for extraction and indexing. Workers wake when a job is recorded and keep a polling path for interrupted work. Indexing and summaries have separate stages so a pending summary does not prevent chat once the report is searchable."
        ]
      },
      {
        "heading": "Retrieval and citations",
        "paragraphs": [
          "The application uses MongoDB access rules to scope documents before searching Chroma. The retrieved text is packaged as numbered excerpts for the configured provider. The answer streams back, and each citation can open the original page through the app."
        ]
      },
      {
        "heading": "What the benchmark measures",
        "paragraphs": [
          "The documented timing compares local ingestion before and after adding worker notifications. It includes polling for indexed state. It leaves live provider latency, answer quality, clinical accuracy and cost unevaluated."
        ]
      }
    ],
    "sources": [
      {
        "label": "Benchmark conditions and regressions",
        "path": "README.md"
      },
      {
        "label": "Indexing and worker stages",
        "path": "server/docs/jobs.py"
      },
      {
        "label": "Document-scoped retrieval",
        "path": "server/chat/chat_query.py"
      },
      {
        "label": "Benchmark implementation",
        "path": "server/benchmark_reports.py"
      }
    ]
  },
  "variantscout": {
    "revision": "d8e2f0445677c62b57f9bbaf90647a40a37ffc01",
    "evidenceNote": "The comparison is retrospective and uses existing ProteinGym measurements.",
    "flow": [
      "Conservation",
      "Language-model scores",
      "Structural context",
      "Combined ranking"
    ],
    "metrics": [
      {
        "label": "Held-out proteins",
        "value": "20",
        "context": "Leave-one-protein-out evaluation grouped by UniProt ID, so multiple assays from the same protein stay together.",
        "limitation": "The held-out units are proteins from the benchmark, not unseen prospective experiments.",
        "sourcePath": "README.md"
      },
      {
        "label": "Functional hits in the Ridge top ten",
        "value": "89.0% vs 63.71%",
        "context": "Mean precision at ten versus the documented random expectation across held-out proteins.",
        "limitation": "Functional hits and top-decile hits are distinct targets. The result does not establish prospective laboratory performance.",
        "sourcePath": "README.md"
      }
    ],
    "sections": [
      {
        "heading": "Putting the signals on the same footing",
        "paragraphs": [
          "The ranker considers evolutionary conservation from alignments, sequence plausibility from ESM-2, structural burial from AlphaFold models, and a conventional amino-acid substitution score. The signals describe different aspects of a candidate, so the evaluation compares them individually before learning a combined ranking."
        ]
      },
      {
        "heading": "Evaluation by held-out protein",
        "paragraphs": [
          "Features and measured fitness are rank-normalized within assays. Ridge and a boosted-tree comparator are evaluated with whole proteins held out rather than splitting individual variants randomly. This tests whether the combination transfers across the benchmark proteins."
        ]
      },
      {
        "heading": "Limits of the ranking",
        "paragraphs": [
          "Assay definitions and background functional rates vary. A high short-list hit rate can still leave relatively few variants in the very top of the measured fitness distribution. The result is a prioritization benchmark, with assay-dependent limits."
        ]
      }
    ],
    "sources": [
      {
        "label": "Reported benchmark and caveats",
        "path": "README.md"
      },
      {
        "label": "Leave-one-protein-out implementation",
        "path": "src/evaluate.py"
      },
      {
        "label": "Structural feature definitions",
        "path": "src/structure.py"
      },
      {
        "label": "Aggregate evaluation table",
        "path": "results/tables/loo_metrics.csv"
      }
    ]
  },
  "fragment-fuse": {
    "revision": "3336b05ebe87c97d7b3e6ad6df004a036b594aa3",
    "flow": [
      "Normalize records",
      "Block candidates",
      "Compare pairs",
      "Score matches",
      "Apply decision thresholds"
    ],
    "sections": [
      {
        "heading": "Find plausible pairs first",
        "paragraphs": [
          "Comparing every business record across sources would create a large set of mostly unrelated pairs. FragmentFuse normalizes fields such as names and addresses, then uses inverted-index blocking to propose plausible matches before computing expensive similarity features."
        ]
      },
      {
        "heading": "Pairwise scoring and decisions",
        "paragraphs": [
          "RapidFuzz and token-level similarities quantify differences between candidate names and addresses. LightGBM scores pairs using these features. Inference separates pair scoring from reranking and final threshold decisions."
        ]
      },
      {
        "heading": "Validation target",
        "paragraphs": [
          "The evaluator computes macro F0.5 across source entities, including singletons, and the training script sweeps decision thresholds on validation. F0.5 emphasizes precision because false merges are costly. Candidate blocking also bounds recall: a correct pair absent from the candidate set cannot be recovered downstream."
        ]
      }
    ],
    "sources": [
      {
        "label": "Challenge problem statement",
        "path": "PROBLEM_STATEMENT.md"
      },
      {
        "label": "Pipeline orchestration",
        "path": "code/business_entity_resolution/src/pipeline.py"
      },
      {
        "label": "Pairwise features",
        "path": "code/business_entity_resolution/src/features.py"
      },
      {
        "label": "Decision rules",
        "path": "code/business_entity_resolution/src/reranker.py"
      },
      {
        "label": "Macro F0.5 evaluator",
        "path": "code/business_entity_resolution/src/evaluate.py"
      }
    ]
  },
  "deepmedalign": {
    "revision": "f262d280f45dcace51e909ea8ad9dd22c8c59c82",
    "evidenceNote": "The results concern experimental brain-mask registration on SynthRad 2023. They do not establish clinical performance.",
    "metrics": [
      {
        "label": "Version 1 mask Dice",
        "value": "0.965 ± 0.006",
        "context": "The project methodology reports this overlap for its initial VoxelMorph model.",
        "limitation": "Its accompanying HD95 was 1.22 mm. The result is reported by the project and depends on the evaluation masks.",
        "sourcePath": "docs/Methodology_and_Results.md"
      },
      {
        "label": "Version 2 mask Dice",
        "value": "0.9953 ± 0.0025",
        "context": "Reported for 36 held-out SynthRad 2023 brain subjects; the same summary reports HD95 of 0.00 ± 0.00 mm.",
        "limitation": "These are brain-mask overlap and boundary metrics on this grid. They do not establish sub-voxel landmark alignment.",
        "sourcePath": "README.md"
      },
      {
        "label": "Version 2 GPU inference",
        "value": "About 50 ms",
        "context": "Reported deformation-field prediction time on GPU.",
        "limitation": "This is an inference estimate, excluding full preprocessing and deployment overhead.",
        "sourcePath": "docs/Methodology_and_Results.md"
      }
    ],
    "sections": [
      {
        "heading": "Aligning CT and MR volumes",
        "paragraphs": [
          "The preprocessing path prepares volumes for a common evaluation grid. SimpleITK rigid, affine and B-spline methods provide iterative baselines. The learned path uses a 3D U-Net to predict a displacement field and a spatial transform to warp the moving CT toward the fixed MR."
        ]
      },
      {
        "heading": "What changed between versions",
        "paragraphs": [
          "The later loss adds mask-overlap supervision and a deformation regularity penalty to the image registration objective. The evaluator compares the warped CT mask with the MR mask using Dice and HD95 and records deformation statistics separately."
        ]
      },
      {
        "heading": "Comparability and limits",
        "paragraphs": [
          "The repository quality-control figure reports different counts for the classical baselines and the learned model. Treat those summary rows as reference results with different coverage. The evaluator skips cases without the required CT mask and uses a fixed voxel size for the HD95 calculation."
        ]
      }
    ],
    "sources": [
      {
        "label": "Methodology and version comparison",
        "path": "docs/Methodology_and_Results.md"
      },
      {
        "label": "Classical registration",
        "path": "src/classical_reg.py"
      },
      {
        "label": "Training losses",
        "path": "src/losses.py"
      },
      {
        "label": "Evaluation and mask handling",
        "path": "scripts/evaluate_voxelmorph.py"
      },
      {
        "label": "Published quality-control figure",
        "path": "results/figures/qc_dashboard.png"
      }
    ]
  },
  "fraud-stream": {
    "revision": "8e6e2ac2cb3637a0a3e5fbd11d9503cd4c8d6220",
    "evidenceNote": "The stream replays synthetic PaySim transactions. Current availability of the historical AWS deployment is unverified.",
    "flow": [
      "PaySim replay",
      "Kafka",
      "FastAPI scoring",
      "PostgreSQL",
      "Streamlit monitor"
    ],
    "sections": [
      {
        "heading": "From event replay to model scores",
        "paragraphs": [
          "A producer replays transaction rows through Kafka. The consumer submits events to FastAPI for inference and persists transaction data and scoring outputs to PostgreSQL. This separates ingestion and scoring so the UI can read persisted results."
        ]
      },
      {
        "heading": "Two complementary detectors",
        "paragraphs": [
          "LightGBM is trained as a supervised classifier and outputs a fraud probability. Isolation Forest learns anomaly patterns from the non-fraud training data and emits a separate flag. The training script reports held-out ranking metrics and the dashboard tracks response latency, flags and a score-distribution drift check."
        ]
      },
      {
        "heading": "Evaluation boundaries",
        "paragraphs": [
          "The training split and Locust workload are available in code. The source review found README estimates for model performance but no matching persisted run artifact, so this page omits those numbers and any load capacity claim. A replay and endpoint benchmark cannot establish live banking performance."
        ]
      }
    ],
    "sources": [
      {
        "label": "Train and evaluate the models",
        "path": "model/train.py"
      },
      {
        "label": "Kafka consumer",
        "path": "consumer/consumer.py"
      },
      {
        "label": "Scoring API",
        "path": "api/main.py"
      },
      {
        "label": "Dashboard and drift monitor",
        "path": "dashboard/dashboard.py"
      },
      {
        "label": "Locust workload",
        "path": "loadtest/locustfile.py"
      }
    ]
  },
  "movie-recommendation": {
    "revision": "9b92e9169bea1c5525bb44bb7602e2d8c999fd74",
    "flow": [
      "Movie metadata",
      "Combined text tags",
      "CountVectorizer",
      "Cosine neighbors",
      "Streamlit selection"
    ],
    "sections": [
      {
        "heading": "Turn metadata into a searchable representation",
        "paragraphs": [
          "The notebook brings together descriptive metadata such as plots, genres, cast and directors. It normalizes the selected fields into text tags and uses CountVectorizer to turn them into a bag-of-words representation."
        ]
      },
      {
        "heading": "Recommend by similarity",
        "paragraphs": [
          "Cosine similarity compares the vectors. The app accepts a title in Streamlit and retrieves its nearest candidates from the precomputed representation. Poster retrieval is a presentation step, separate from ranking."
        ]
      },
      {
        "heading": "Evaluation boundary",
        "paragraphs": [
          "Text overlap is a useful starting point for related titles, but it does not learn individual viewing preferences. The repository describes the recommendation method without a measured ranking-quality or user-study result."
        ]
      }
    ],
    "sources": [
      {
        "label": "Repository overview",
        "path": "README.md"
      },
      {
        "label": "Metadata and similarity notebook",
        "path": "recommend.ipynb"
      },
      {
        "label": "Application dependencies",
        "path": "requirements.txt"
      }
    ]
  },
  "crop-yield": {
    "revision": "6fc7d1a3cb39ab484808aecc0edbb465b1afab9d",
    "flow": [
      "Clean tabular data",
      "Encode and scale",
      "Decision tree",
      "Streamlit estimate"
    ],
    "sections": [
      {
        "heading": "Build a tabular prediction pipeline",
        "paragraphs": [
          "The notebook removes duplicates, prepares categorical and numerical fields, and compares regressors on a held-out split. The preprocessing pipeline one-hot encodes country and crop and scales the numerical inputs before the selected decision tree estimates yield."
        ]
      },
      {
        "heading": "Inputs and evaluation",
        "paragraphs": [
          "The Streamlit form takes year, country, average annual rainfall, average temperature, pesticide tonnage and crop. It returns yield in hectograms per hectare. The notebook uses a random 80/20 row split and compares mean squared error and R². The app does not report a geographic or forward-in-time holdout."
        ]
      }
    ],
    "sources": [
      {
        "label": "Training notebook and held-out comparison",
        "path": "data.ipynb"
      },
      {
        "label": "Streamlit input and prediction",
        "path": "src/app.py"
      },
      {
        "label": "Dependencies",
        "path": "requirements.txt"
      }
    ]
  },
  "smartsweep": {
    "evidenceNote": "The Semester 5 report documents classifier evaluation, electrical simulations, and system design. The repository and evidence of physical integration remain unavailable.",
    "flow": [
      "ESP32-CAM photos via HTTP",
      "Laptop classifier and decision logic",
      "ESP32 telemetry and commands via MQTT"
    ],
    "metrics": [
      {
        "label": "Unseen photo classification accuracy",
        "value": "84.8%",
        "context": "Semester 5 report, Table 7. Nested cross-validation over 751 photos returned 84.8% ± 2.0% accuracy and 0.848 macro F1.",
        "limitation": "The scores come from held-out folds of the image collection. They do not establish performance on the proposed camera or an integrated prototype."
      }
    ],
    "sections": [
      {
        "heading": "Why combine vision and electrical sensing?",
        "paragraphs": [
          "Rooftop solar panels can lose output for several reasons, only some of which justify cleaning. The design combines a camera view with panel electrical readings and light measurements. A rail-mounted cleaning assembly and cover were designed around a small demonstration panel."
        ]
      },
      {
        "heading": "Completed in Semester 5",
        "paragraphs": [
          "The first condition classifier distinguished clean, dusty, bird-dropping and damaged panels. Preprocessed photographs were represented using MobileNetV2 and EfficientNet-Lite4 features and classified with an SVM. Nested cross-validation kept grouped duplicates together. Dust and bird droppings were the most frequently confused pair."
        ]
      },
      {
        "heading": "Simulated and designed",
        "paragraphs": [
          "The report simulates current–voltage and power–voltage signatures under different surface conditions. The proposed ESP32 controller handles telemetry and local safety rules. A separate ESP32-CAM sends photos by HTTP to a laptop that handles inference and decisions. Controller communication uses MQTT. This is the documented architecture, independent of an operational prototype."
        ]
      },
      {
        "heading": "Planned integration",
        "paragraphs": [
          "Firmware, laptop server, app, physical integration and YOLO-based localization were planned for Semester 6. The classifier identifies a condition in a photo. A separate detector would be needed to locate a spot on the panel."
        ]
      }
    ]
  },
}
