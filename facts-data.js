/* Generated synthetic facts, no network requests. */
(function(root){const value={
  "s20|s13": [
    {
      "id": "F1",
      "label": "Session context",
      "fact": "Synthetic workout Upper body A on 2026-12-20, 44 minutes; consistent recorded load convention kg x reps. Baseline: Upper body A on 2026-12-13.",
      "area": "summary"
    },
    {
      "id": "F2",
      "label": "Workout volume",
      "fact": "Same plan and identical exercise list. Current volume 1600 kg; baseline 1480 kg; change 120 kg (8.1%). All matched per-set recorded loads are unchanged; the recorded volume difference is attributable to repetition changes. Recorded volume change does not prove fitness or health improvement.",
      "area": "comparison"
    },
    {
      "id": "F3",
      "label": "Dumbbell bench press",
      "fact": "Dumbbell bench press: current 400 kg, 4 sets, 40 reps, recorded load 10 kg; per-set reps [10, 10, 10, 10]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: Felt more controlled than last session; baseline 360 kg, 4 sets, 36 reps, recorded load 10 kg; per-set reps [10, 9, 9, 8]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: Higher perceived difficulty. Comparable action, change 40 kg (11.1%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
      "area": "comparison",
      "exerciseId": "bench",
      "sets": [
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 10
        }
      ],
      "baselineSets": [
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 8
        }
      ],
      "effort_note": "Felt more controlled than last session",
      "baseline_effort_note": "Higher perceived difficulty"
    },
    {
      "id": "F4",
      "label": "Seated cable row",
      "fact": "Seated cable row: current 880 kg, 4 sets, 22 reps, recorded load 40 kg; per-set reps [6, 6, 5, 5]; per-set loads [40, 40, 40, 40] kg; simulated subjective note: Completed all logged sets; baseline 800 kg, 4 sets, 20 reps, recorded load 40 kg; per-set reps [5, 5, 5, 5]; per-set loads [40, 40, 40, 40] kg; simulated subjective note: not recorded. Comparable action, change 80 kg (10%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
      "area": "comparison",
      "exerciseId": "row",
      "sets": [
        {
          "load_kg": 40,
          "reps": 6
        },
        {
          "load_kg": 40,
          "reps": 6
        },
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        }
      ],
      "baselineSets": [
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        }
      ],
      "effort_note": "Completed all logged sets",
      "baseline_effort_note": null
    },
    {
      "id": "F5",
      "label": "Lateral raise",
      "fact": "Lateral raise: current 320 kg, 4 sets, 40 reps, recorded load 8 kg; per-set reps [10, 10, 10, 10]; per-set loads [8, 8, 8, 8] kg; simulated subjective note: Similar perceived difficulty; baseline 320 kg, 4 sets, 40 reps, recorded load 8 kg; per-set reps [10, 10, 10, 10]; per-set loads [8, 8, 8, 8] kg; simulated subjective note: not recorded. Comparable action, change 0 kg (0%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
      "area": "comparison",
      "exerciseId": "fly",
      "sets": [
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        }
      ],
      "baselineSets": [
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        }
      ],
      "effort_note": "Similar perceived difficulty",
      "baseline_effort_note": null
    },
    {
      "id": "F6",
      "label": "Data coverage",
      "fact": "3 of 3 exercise intervals have valid non-overlapping timestamps; 3 have matching samples. 45 valid simulated heart-rate samples. Sampling does not establish cause or health status.",
      "area": "timeline"
    },
    {
      "id": "F7",
      "label": "Heart-rate context",
      "fact": "Highest recorded heart-rate sample 149 bpm at minute 27 in the logged Seated cable row interval. Average recorded sample 124.7 bpm; minimum 85 bpm; 45 valid samples. Time alignment does not establish cause.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F8",
      "label": "Dumbbell bench press timeline",
      "fact": "Dumbbell bench press: logged minute 5 to 17; 12 matching samples, observed range 122 to 143 bpm, average 132.3 bpm.",
      "area": "timeline",
      "exerciseId": "bench"
    },
    {
      "id": "F9",
      "label": "Seated cable row timeline",
      "fact": "Seated cable row: logged minute 20 to 31; 11 matching samples, observed range 126 to 149 bpm, average 136.4 bpm.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F10",
      "label": "Lateral raise timeline",
      "fact": "Lateral raise: logged minute 34 to 42; 8 matching samples, observed range 129 to 148 bpm, average 139.3 bpm.",
      "area": "timeline",
      "exerciseId": "fly"
    }
  ],
  "s20|s06": [
    {
      "id": "F1",
      "label": "Session context",
      "fact": "Synthetic workout Upper body A on 2026-12-20, 44 minutes; consistent recorded load convention kg x reps. Baseline: Upper body A on 2026-12-06.",
      "area": "summary"
    },
    {
      "id": "F2",
      "label": "Workout volume",
      "fact": "Current recorded volume 1600 kg. Baseline recorded volume 1560 kg. Different exercise mix; overall change is not comparable. No whole-session percentage is available.",
      "area": "comparison"
    },
    {
      "id": "F3",
      "label": "Dumbbell bench press",
      "fact": "Dumbbell bench press: current 400 kg, 4 sets, 40 reps, recorded load 10 kg; per-set reps [10, 10, 10, 10]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: Felt more controlled than last session; baseline 340 kg, 4 sets, 34 reps, recorded load 10 kg; per-set reps [9, 9, 8, 8]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: not recorded. Comparable action, change 60 kg (17.6%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
      "area": "comparison",
      "exerciseId": "bench",
      "sets": [
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 10
        }
      ],
      "baselineSets": [
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 8
        },
        {
          "load_kg": 10,
          "reps": 8
        }
      ],
      "effort_note": "Felt more controlled than last session",
      "baseline_effort_note": null
    },
    {
      "id": "F4",
      "label": "Seated cable row",
      "fact": "Seated cable row: current 880 kg, 4 sets, 22 reps, recorded load 40 kg; per-set reps [6, 6, 5, 5]; per-set loads [40, 40, 40, 40] kg; simulated subjective note: Completed all logged sets; baseline 770 kg, 4 sets, 22 reps, recorded load 35 kg; per-set reps [6, 6, 5, 5]; per-set loads [35, 35, 35, 35] kg; simulated subjective note: not recorded. Comparable action, change 110 kg (14.3%). ",
      "area": "comparison",
      "exerciseId": "row",
      "sets": [
        {
          "load_kg": 40,
          "reps": 6
        },
        {
          "load_kg": 40,
          "reps": 6
        },
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        }
      ],
      "baselineSets": [
        {
          "load_kg": 35,
          "reps": 6
        },
        {
          "load_kg": 35,
          "reps": 6
        },
        {
          "load_kg": 35,
          "reps": 5
        },
        {
          "load_kg": 35,
          "reps": 5
        }
      ],
      "effort_note": "Completed all logged sets",
      "baseline_effort_note": null
    },
    {
      "id": "F5",
      "label": "Lateral raise",
      "fact": "Lateral raise: current 320 kg, 4 sets, 40 reps, recorded load 8 kg; per-set reps [10, 10, 10, 10]; per-set loads [8, 8, 8, 8] kg; simulated subjective note: Similar perceived difficulty; baseline not recorded. Status new; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "fly",
      "sets": [
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        }
      ],
      "baselineSets": null,
      "effort_note": "Similar perceived difficulty",
      "baseline_effort_note": null
    },
    {
      "id": "F6",
      "label": "Triceps pushdown",
      "fact": "Triceps pushdown: current not recorded; baseline 450 kg, 3 sets, 30 reps, recorded load 15 kg; per-set reps [10, 10, 10]; per-set loads [15, 15, 15] kg; simulated subjective note: not recorded. Status not-recorded; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "tricep",
      "sets": null,
      "baselineSets": [
        {
          "load_kg": 15,
          "reps": 10
        },
        {
          "load_kg": 15,
          "reps": 10
        },
        {
          "load_kg": 15,
          "reps": 10
        }
      ],
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F7",
      "label": "Data coverage",
      "fact": "3 of 3 exercise intervals have valid non-overlapping timestamps; 3 have matching samples. 45 valid simulated heart-rate samples. Sampling does not establish cause or health status.",
      "area": "timeline"
    },
    {
      "id": "F8",
      "label": "Heart-rate context",
      "fact": "Highest recorded heart-rate sample 149 bpm at minute 27 in the logged Seated cable row interval. Average recorded sample 124.7 bpm; minimum 85 bpm; 45 valid samples. Time alignment does not establish cause.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F9",
      "label": "Dumbbell bench press timeline",
      "fact": "Dumbbell bench press: logged minute 5 to 17; 12 matching samples, observed range 122 to 143 bpm, average 132.3 bpm.",
      "area": "timeline",
      "exerciseId": "bench"
    },
    {
      "id": "F10",
      "label": "Seated cable row timeline",
      "fact": "Seated cable row: logged minute 20 to 31; 11 matching samples, observed range 126 to 149 bpm, average 136.4 bpm.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F11",
      "label": "Lateral raise timeline",
      "fact": "Lateral raise: logged minute 34 to 42; 8 matching samples, observed range 129 to 148 bpm, average 139.3 bpm.",
      "area": "timeline",
      "exerciseId": "fly"
    }
  ],
  "s18|": [
    {
      "id": "F1",
      "label": "Session context",
      "fact": "Synthetic workout Lower body A on 2026-12-18, 38 minutes; consistent recorded load convention kg x reps. No earlier same-plan session.",
      "area": "summary"
    },
    {
      "id": "F2",
      "label": "Workout volume",
      "fact": "Current recorded volume 2850 kg. No earlier same-plan baseline. No whole-session percentage is available.",
      "area": "comparison"
    },
    {
      "id": "F3",
      "label": "Leg press",
      "fact": "Leg press: current 2100 kg, 3 sets, 28 reps, recorded load 75 kg; per-set reps [10, 10, 8]; per-set loads [75, 75, 75] kg; simulated subjective note: Recorded three sets; baseline no earlier same-plan session. Status no-baseline; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "leg",
      "sets": [
        {
          "load_kg": 75,
          "reps": 10
        },
        {
          "load_kg": 75,
          "reps": 10
        },
        {
          "load_kg": 75,
          "reps": 8
        }
      ],
      "baselineSets": null,
      "effort_note": "Recorded three sets",
      "baseline_effort_note": null
    },
    {
      "id": "F4",
      "label": "Leg curl",
      "fact": "Leg curl: current 750 kg, 3 sets, 30 reps, recorded load 25 kg; per-set reps [10, 10, 10]; per-set loads [25, 25, 25] kg; simulated subjective note: Recorded three sets; baseline no earlier same-plan session. Status no-baseline; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "curl",
      "sets": [
        {
          "load_kg": 25,
          "reps": 10
        },
        {
          "load_kg": 25,
          "reps": 10
        },
        {
          "load_kg": 25,
          "reps": 10
        }
      ],
      "baselineSets": null,
      "effort_note": "Recorded three sets",
      "baseline_effort_note": null
    },
    {
      "id": "F5",
      "label": "Data coverage",
      "fact": "2 of 2 exercise intervals have valid non-overlapping timestamps; 2 have matching samples. 39 valid simulated heart-rate samples. Sampling does not establish cause or health status.",
      "area": "timeline"
    },
    {
      "id": "F6",
      "label": "Heart-rate context",
      "fact": "Highest recorded heart-rate sample 149 bpm at minute 27 in the logged Leg curl interval. Average recorded sample 122.6 bpm; minimum 90 bpm; 39 valid samples. Time alignment does not establish cause.",
      "area": "timeline",
      "exerciseId": "curl"
    },
    {
      "id": "F7",
      "label": "Leg press timeline",
      "fact": "Leg press: logged minute 4 to 18; 14 matching samples, observed range 122 to 143 bpm, average 132.1 bpm.",
      "area": "timeline",
      "exerciseId": "leg"
    },
    {
      "id": "F8",
      "label": "Leg curl timeline",
      "fact": "Leg curl: logged minute 22 to 34; 12 matching samples, observed range 129 to 149 bpm, average 137.4 bpm.",
      "area": "timeline",
      "exerciseId": "curl"
    }
  ],
  "s13|s06": [
    {
      "id": "F1",
      "label": "Session context",
      "fact": "Synthetic workout Upper body A on 2026-12-13, 42 minutes; consistent recorded load convention kg x reps. Baseline: Upper body A on 2026-12-06.",
      "area": "summary"
    },
    {
      "id": "F2",
      "label": "Workout volume",
      "fact": "Current recorded volume 1480 kg. Baseline recorded volume 1560 kg. Different exercise mix; overall change is not comparable. No whole-session percentage is available.",
      "area": "comparison"
    },
    {
      "id": "F3",
      "label": "Dumbbell bench press",
      "fact": "Dumbbell bench press: current 360 kg, 4 sets, 36 reps, recorded load 10 kg; per-set reps [10, 9, 9, 8]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: Higher perceived difficulty; baseline 340 kg, 4 sets, 34 reps, recorded load 10 kg; per-set reps [9, 9, 8, 8]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: not recorded. Comparable action, change 20 kg (5.9%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
      "area": "comparison",
      "exerciseId": "bench",
      "sets": [
        {
          "load_kg": 10,
          "reps": 10
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 8
        }
      ],
      "baselineSets": [
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 8
        },
        {
          "load_kg": 10,
          "reps": 8
        }
      ],
      "effort_note": "Higher perceived difficulty",
      "baseline_effort_note": null
    },
    {
      "id": "F4",
      "label": "Seated cable row",
      "fact": "Seated cable row: current 800 kg, 4 sets, 20 reps, recorded load 40 kg; per-set reps [5, 5, 5, 5]; per-set loads [40, 40, 40, 40] kg; simulated subjective note: not recorded; baseline 770 kg, 4 sets, 22 reps, recorded load 35 kg; per-set reps [6, 6, 5, 5]; per-set loads [35, 35, 35, 35] kg; simulated subjective note: not recorded. Comparable action, change 30 kg (3.9%). ",
      "area": "comparison",
      "exerciseId": "row",
      "sets": [
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        },
        {
          "load_kg": 40,
          "reps": 5
        }
      ],
      "baselineSets": [
        {
          "load_kg": 35,
          "reps": 6
        },
        {
          "load_kg": 35,
          "reps": 6
        },
        {
          "load_kg": 35,
          "reps": 5
        },
        {
          "load_kg": 35,
          "reps": 5
        }
      ],
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F5",
      "label": "Lateral raise",
      "fact": "Lateral raise: current 320 kg, 4 sets, 40 reps, recorded load 8 kg; per-set reps [10, 10, 10, 10]; per-set loads [8, 8, 8, 8] kg; simulated subjective note: not recorded; baseline not recorded. Status new; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "fly",
      "sets": [
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        },
        {
          "load_kg": 8,
          "reps": 10
        }
      ],
      "baselineSets": null,
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F6",
      "label": "Triceps pushdown",
      "fact": "Triceps pushdown: current not recorded; baseline 450 kg, 3 sets, 30 reps, recorded load 15 kg; per-set reps [10, 10, 10]; per-set loads [15, 15, 15] kg; simulated subjective note: not recorded. Status not-recorded; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "tricep",
      "sets": null,
      "baselineSets": [
        {
          "load_kg": 15,
          "reps": 10
        },
        {
          "load_kg": 15,
          "reps": 10
        },
        {
          "load_kg": 15,
          "reps": 10
        }
      ],
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F7",
      "label": "Data coverage",
      "fact": "3 of 3 exercise intervals have valid non-overlapping timestamps; 3 have matching samples. 43 valid simulated heart-rate samples. Sampling does not establish cause or health status.",
      "area": "timeline"
    },
    {
      "id": "F8",
      "label": "Heart-rate context",
      "fact": "Highest recorded heart-rate sample 144 bpm at minute 27 in the logged Seated cable row interval. Average recorded sample 119.1 bpm; minimum 80 bpm; 43 valid samples. Time alignment does not establish cause.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F9",
      "label": "Dumbbell bench press timeline",
      "fact": "Dumbbell bench press: logged minute 5 to 16; 11 matching samples, observed range 117 to 138 bpm, average 126.7 bpm.",
      "area": "timeline",
      "exerciseId": "bench"
    },
    {
      "id": "F10",
      "label": "Seated cable row timeline",
      "fact": "Seated cable row: logged minute 19 to 30; 11 matching samples, observed range 119 to 144 bpm, average 130.9 bpm.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F11",
      "label": "Lateral raise timeline",
      "fact": "Lateral raise: logged minute 33 to 40; 7 matching samples, observed range 124 to 143 bpm, average 134 bpm.",
      "area": "timeline",
      "exerciseId": "fly"
    }
  ],
  "s06|": [
    {
      "id": "F1",
      "label": "Session context",
      "fact": "Synthetic workout Upper body A on 2026-12-06, 43 minutes; consistent recorded load convention kg x reps. No earlier same-plan session.",
      "area": "summary"
    },
    {
      "id": "F2",
      "label": "Workout volume",
      "fact": "Current recorded volume 1560 kg. No earlier same-plan baseline. No whole-session percentage is available.",
      "area": "comparison"
    },
    {
      "id": "F3",
      "label": "Dumbbell bench press",
      "fact": "Dumbbell bench press: current 340 kg, 4 sets, 34 reps, recorded load 10 kg; per-set reps [9, 9, 8, 8]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: not recorded; baseline no earlier same-plan session. Status no-baseline; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "bench",
      "sets": [
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 9
        },
        {
          "load_kg": 10,
          "reps": 8
        },
        {
          "load_kg": 10,
          "reps": 8
        }
      ],
      "baselineSets": null,
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F4",
      "label": "Seated cable row",
      "fact": "Seated cable row: current 770 kg, 4 sets, 22 reps, recorded load 35 kg; per-set reps [6, 6, 5, 5]; per-set loads [35, 35, 35, 35] kg; simulated subjective note: not recorded; baseline no earlier same-plan session. Status no-baseline; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "row",
      "sets": [
        {
          "load_kg": 35,
          "reps": 6
        },
        {
          "load_kg": 35,
          "reps": 6
        },
        {
          "load_kg": 35,
          "reps": 5
        },
        {
          "load_kg": 35,
          "reps": 5
        }
      ],
      "baselineSets": null,
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F5",
      "label": "Triceps pushdown",
      "fact": "Triceps pushdown: current 450 kg, 3 sets, 30 reps, recorded load 15 kg; per-set reps [10, 10, 10]; per-set loads [15, 15, 15] kg; simulated subjective note: not recorded; baseline no earlier same-plan session. Status no-baseline; no action-level percentage is available.",
      "area": "comparison",
      "exerciseId": "tricep",
      "sets": [
        {
          "load_kg": 15,
          "reps": 10
        },
        {
          "load_kg": 15,
          "reps": 10
        },
        {
          "load_kg": 15,
          "reps": 10
        }
      ],
      "baselineSets": null,
      "effort_note": null,
      "baseline_effort_note": null
    },
    {
      "id": "F6",
      "label": "Data coverage",
      "fact": "2 of 3 exercise intervals have valid non-overlapping timestamps; 0 have matching samples. 0 valid simulated heart-rate samples. Sampling does not establish cause or health status.",
      "area": "timeline"
    },
    {
      "id": "F7",
      "label": "Heart-rate data missing",
      "fact": "No valid wearable samples. No heart-rate average, peak, comparison or action association can be established.",
      "area": "timeline"
    },
    {
      "id": "F8",
      "label": "Dumbbell bench press timeline",
      "fact": "Dumbbell bench press: logged minute 5 to 17; 0 matching samples; no reliable heart-rate observation.",
      "area": "timeline",
      "exerciseId": "bench"
    },
    {
      "id": "F9",
      "label": "Seated cable row timeline",
      "fact": "Seated cable row: logged minute 20 to 31; 0 matching samples; no reliable heart-rate observation.",
      "area": "timeline",
      "exerciseId": "row"
    },
    {
      "id": "F10",
      "label": "Triceps pushdown timeline",
      "fact": "Triceps pushdown: missing or ambiguous timestamp; 0 matching samples; no reliable heart-rate observation.",
      "area": "timeline",
      "exerciseId": "tricep"
    }
  ]
};if(typeof module==="object"&&module.exports)module.exports=value;else root.TrainLensFacts=value;})(typeof globalThis!=="undefined"?globalThis:this);
