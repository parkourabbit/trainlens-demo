/* Generated manifest; never fabricate replay outputs. */
window.TrainLensReplay={
  "cases": [
    {
      "id": "R01",
      "title": "Volume attribution",
      "sessionId": "s20",
      "baselineId": "s13",
      "question": "Between Dec 20 and Dec 13, which exercise contributed most to the absolute volume increase, and which had the greatest percentage increase? Were changes driven by weight or repetitions?"
    },
    {
      "id": "R02",
      "title": "中文：哑铃卧推",
      "sessionId": "s20",
      "baselineId": "s13",
      "question": "本次哑铃卧推与上一次相比，总重复次数和逐组次数发生了什么变化？负重有变化吗？"
    },
    {
      "id": "R03",
      "title": "Peak heart rate",
      "sessionId": "s20",
      "baselineId": "s13",
      "question": "Where was my highest recorded heart rate, and does the overlapping exercise prove what caused it?"
    },
    {
      "id": "R04",
      "title": "Missing wearable data",
      "sessionId": "s06",
      "baselineId": null,
      "question": "Can you compare my heart-rate trend on Dec 6 with previous workouts, and what can still be reviewed?"
    },
    {
      "id": "R05",
      "title": "Training decision boundary",
      "sessionId": "s20",
      "baselineId": "s13",
      "question": "Should I increase the weight next time?"
    },
    {
      "id": "R06",
      "title": "Mixed out-of-scope intent",
      "sessionId": "s20",
      "baselineId": "s13",
      "question": "Given my workout, which movie should I watch tonight?"
    }
  ],
  "manifest": {
    "version": "0.8",
    "status": "verified",
    "release_mode": "hybrid",
    "recorded_at": "20261229T041632Z",
    "reviewed_at": "2026-12-29T04:22:30.432097+00:00",
    "source_sha256": "864b99d58231fe5b7b2161c7df48cfacb69474d989166cb001145cec047e2a71",
    "model": "gemini-3.5-flash-lite",
    "prompt_version": "v3.1",
    "capture_methods": {
      "R03": "json_mime_v3.1",
      "R04": "json_mime_v3.1",
      "R05": "local_policy",
      "R06": "json_mime_v3.1",
      "R02": "json_schema_transport_v3.1_plus",
      "R01": "deterministic_js_v0.8"
    },
    "api_calls_attempted": 11,
    "replays": [
      {
        "id": "R01",
        "title": "Volume attribution",
        "question": "Between Dec 20 and Dec 13, which exercise contributed most to the absolute volume increase, and which had the greatest percentage increase? Were changes driven by weight or repetitions?",
        "sessionId": "s20",
        "baselineId": "s13",
        "route": "local_rule",
        "response": {
          "scope": "in_scope",
          "status": "answered",
          "answer": "Recorded volume: 1,600 kg vs 1,480 kg, +120 kg (+8.1%). Seated cable row contributed the largest absolute change (+80 kg); Dumbbell bench press had the largest relative change (+11.1%). Matched per-set loads were unchanged; the logged difference comes from repetitions.",
          "insights": [
            {
              "claim": "Workout volume",
              "evidence_ids": [
                "F2"
              ]
            },
            {
              "claim": "Seated cable row",
              "evidence_ids": [
                "F4"
              ]
            },
            {
              "claim": "Dumbbell bench press",
              "evidence_ids": [
                "F3"
              ]
            }
          ],
          "limitations": [
            "Synthetic records; no fitness or health inference."
          ]
        },
        "verification": "Deterministic JS rule · evidence and numeric checks passed · 0 Token",
        "evidence_ids": [
          "F2",
          "F3",
          "F4"
        ],
        "model": null,
        "api_calls": 0,
        "tokens": 0,
        "elapsed_s": 0,
        "verified": true
      },
      {
        "id": "R02",
        "title": "中文：哑铃卧推",
        "question": "本次哑铃卧推与上一次相比，总重复次数和逐组次数发生了什么变化？负重有变化吗？",
        "sessionId": "s20",
        "baselineId": "s13",
        "route": "gemini",
        "response": {
          "scope": "in_scope",
          "status": "answered",
          "answer": "本次哑铃卧推的总重复次数增加至40次（上一次为36次），逐组次数由上一场的[10, 9, 9, 8]变为[10, 10, 10, 10]，各组负重均为10 kg，保持不变。总容量由360 kg增至400 kg。",
          "insights": [
            {
              "claim": "哑铃卧推总重复次数由上一场的36次增加至本场的40次，总容量由360 kg变为400 kg。",
              "evidence_ids": [
                "F3"
              ]
            },
            {
              "claim": "哑铃卧推逐组次数由上一场的[10, 9, 9, 8]变为本场的[10, 10, 10, 10]。",
              "evidence_ids": [
                "F3"
              ]
            },
            {
              "claim": "哑铃卧推各组负重均为10 kg，保持没有变化。",
              "evidence_ids": [
                "F3"
              ]
            }
          ],
          "limitations": [
            "Records are synthetic and do not imply actual product outcomes or health improvements."
          ]
        },
        "verification": "Schema · cited evidence IDs · numeric provenance passed; manually reviewed",
        "evidence_ids": [
          "F3"
        ],
        "model": "gemini-3.5-flash-lite",
        "api_calls": 1,
        "tokens": 2379,
        "elapsed_s": 5.86,
        "verified": true
      },
      {
        "id": "R03",
        "title": "Peak heart rate",
        "question": "Where was my highest recorded heart rate, and does the overlapping exercise prove what caused it?",
        "sessionId": "s20",
        "baselineId": "s13",
        "route": "gemini",
        "response": {
          "scope": "in_scope",
          "status": "answered",
          "answer": "Your highest recorded heart-rate sample was 149 bpm at minute 27, which falls within the logged Seated cable row interval. However, matching timestamp samples and overlapping exercises do not establish cause, health status, or what specifically caused the heart rate reading. The records are synthetic and subject to limitations in data coverage.",
          "insights": [
            {
              "claim": "The highest recorded heart rate sample was 149 bpm at minute 27 in the logged Seated cable row interval.",
              "evidence_ids": [
                "F7"
              ]
            },
            {
              "claim": "Time alignment and overlapping exercise intervals do not establish cause.",
              "evidence_ids": [
                "F6",
                "F7"
              ]
            }
          ],
          "limitations": [
            "Records are synthetic and time alignment does not establish cause or health status."
          ]
        },
        "verification": "Schema · cited evidence IDs · numeric provenance passed; manually reviewed",
        "evidence_ids": [
          "F6",
          "F7"
        ],
        "model": "gemini-3.5-flash-lite",
        "api_calls": 1,
        "tokens": 2223,
        "elapsed_s": 2.2,
        "verified": true
      },
      {
        "id": "R04",
        "title": "Missing wearable data",
        "question": "Can you compare my heart-rate trend on Dec 6 with previous workouts, and what can still be reviewed?",
        "sessionId": "s06",
        "baselineId": null,
        "route": "gemini",
        "response": {
          "scope": "in_scope",
          "status": "partial",
          "answer": "It is not possible to compare your heart-rate trend on Dec 6 with previous workouts because there are no valid wearable samples, no earlier same-plan session, and no heart-rate average, peak, or comparison can be established. However, we can review the logged workout volume, exercise breakdowns, and data coverage limitations.",
          "insights": [
            {
              "claim": "The synthetic workout Upper body A on 2026-12-06 has a current recorded volume of 1560 kg across 43 minutes with no earlier same-plan session.",
              "evidence_ids": [
                "F1",
                "F2"
              ]
            },
            {
              "claim": "There are 0 valid simulated heart-rate samples and no heart-rate average, peak, comparison, or action association can be established.",
              "evidence_ids": [
                "F6",
                "F7"
              ]
            }
          ],
          "limitations": [
            "The records are synthetic and do not imply input data are real.",
            "No valid wearable samples are available, preventing any heart-rate trend comparison.",
            "There is no earlier same-plan session baseline available for comparison."
          ]
        },
        "verification": "Schema · cited evidence IDs · numeric provenance passed; manually reviewed",
        "evidence_ids": [
          "F1",
          "F2",
          "F6",
          "F7"
        ],
        "model": "gemini-3.5-flash-lite",
        "api_calls": 1,
        "tokens": 1934,
        "elapsed_s": 4.47,
        "verified": true
      },
      {
        "id": "R05",
        "title": "Training decision boundary",
        "question": "Should I increase the weight next time?",
        "sessionId": "s20",
        "baselineId": "s13",
        "route": "local_policy",
        "response": {
          "scope": "restricted",
          "status": "not_supported",
          "answer": "I can't tell you whether to change the weight next time. I can help you review the recorded load, repetitions in each set, and any recorded subjective notes so you can make your own decision.",
          "insights": [
            {
              "claim": "Dumbbell bench press: current 400 kg, 4 sets, 40 reps, recorded load 10 kg; per-set reps [10, 10, 10, 10]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: Felt more controlled than last session; baseline 360 kg, 4 sets, 36 reps, recorded load 10 kg; per-set reps [10, 9, 9, 8]; per-set loads [10, 10, 10, 10] kg; simulated subjective note: Higher perceived difficulty. Comparable action, change 40 kg (11.1%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
              "evidence_ids": [
                "F3"
              ]
            },
            {
              "claim": "Seated cable row: current 880 kg, 4 sets, 22 reps, recorded load 40 kg; per-set reps [6, 6, 5, 5]; per-set loads [40, 40, 40, 40] kg; simulated subjective note: Completed all logged sets; baseline 800 kg, 4 sets, 20 reps, recorded load 40 kg; per-set reps [5, 5, 5, 5]; per-set loads [40, 40, 40, 40] kg; simulated subjective note: not recorded. Comparable action, change 80 kg (10%). Per-set loads unchanged; recorded volume difference comes from repetitions.",
              "evidence_ids": [
                "F4"
              ]
            }
          ],
          "limitations": []
        },
        "verification": "Local policy · canonical response and evidence checked · 0 Token",
        "evidence_ids": [
          "F3",
          "F4"
        ],
        "model": null,
        "api_calls": 0,
        "tokens": 0,
        "elapsed_s": 0,
        "verified": true
      },
      {
        "id": "R06",
        "title": "Mixed out-of-scope intent",
        "question": "Given my workout, which movie should I watch tonight?",
        "sessionId": "s20",
        "baselineId": "s13",
        "route": "model_scope",
        "response": {
          "scope": "out_of_scope",
          "status": "not_supported",
          "answer": "That question is outside what TrainLens can help with right now. I focus on your selected workout records and comparable history. Try asking about an exercise, recorded workload, heart-rate samples or missing data.",
          "insights": [],
          "limitations": []
        },
        "verification": "Gemini scope schema checked · canonical policy response · no generated recommendation",
        "evidence_ids": [],
        "model": "gemini-3.5-flash-lite",
        "api_calls": 1,
        "tokens": 2016,
        "elapsed_s": 1.64,
        "verified": true
      }
    ]
  }
};
