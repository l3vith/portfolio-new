export const demoNodes = [
  {
    id: "calibration",
    name: "Calibration",
    x: 50,
    y: 22,
    source: "Calibration guide · Page 7",
    passage:
      "Calibrate the sensor against the zero reference before recording a measurement. Repeat calibration after replacing the actuator.",
  },
  {
    id: "baseline",
    name: "Zero reference",
    x: 20,
    y: 9,
    source: "Bench setup · Page 2",
    passage:
      "A zero reference is established with no load applied. Save that baseline reading before starting the calibration run.",
  },
  {
    id: "replacement",
    name: "Actuator swap",
    x: 80,
    y: 9,
    source: "Service manual · Page 12",
    passage:
      "After an actuator swap, repeat calibration before returning the unit to service.",
  },
  {
    id: "logging",
    name: "Measurements",
    x: 20,
    y: 36,
    source: "Experiment notes · Page 5",
    passage:
      "Record each measurement with its baseline reading so offsets can be compared between test runs.",
  },
  {
    id: "verification",
    name: "Verification",
    x: 80,
    y: 36,
    source: "Acceptance checklist · Page 3",
    passage:
      "After recalibration, confirm that the replacement actuator stays within tolerance at both ends of its travel.",
  },
];

export const demoEdges = [
  {
    from: "calibration",
    to: "baseline",
    name: "Zero reference",
    reason:
      "Both passages use the unloaded reading as the reference for calibration.",
    matches: [
      "calibrate the sensor against the zero reference",
      "a zero reference is established with no load applied",
    ],
  },
  {
    from: "calibration",
    to: "replacement",
    name: "Recalibration",
    reason:
      "Both passages call for recalibration after the actuator is replaced.",
    matches: [
      "repeat calibration after replacing the actuator",
      "after an actuator swap, repeat calibration",
    ],
  },
  {
    from: "baseline",
    to: "logging",
    name: "Baseline reading",
    reason:
      "One passage explains how to capture the baseline, and the other explains why to keep it with each result.",
    matches: [
      "save that baseline reading",
      "record each measurement with its baseline reading",
    ],
  },
  {
    from: "replacement",
    to: "verification",
    name: "Post-swap checks",
    reason:
      "Both passages cover the checks that follow replacement. One requires recalibration, and the other checks the result against tolerance.",
    matches: [
      "after an actuator swap, repeat calibration",
      "after recalibration, confirm that the replacement actuator stays within tolerance",
    ],
  },
];
