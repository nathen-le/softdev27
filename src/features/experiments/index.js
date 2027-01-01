import { lazy } from 'react';

export const experiments = {
  'electron-flow': lazy(() => import('./ElectronFlow.jsx')),
  'vir-lab': lazy(() => import('./VIRLab.jsx')),
  'ohms-law': lazy(() => import('./OhmsLaw.jsx')),
  'power-source': lazy(() => import('./PowerSource.jsx')),
  'led-lab': lazy(() => import('./LEDLab.jsx')),
  'switch-wires': lazy(() => import('./SwitchWires.jsx')),
  'grid-broken': lazy(() => import('./BrokenCircuit.jsx')),
  series: lazy(() => import('./SeriesParallel.jsx').then((m) => ({ default: m.SeriesExperiment }))),
  parallel: lazy(() => import('./SeriesParallel.jsx').then((m) => ({ default: m.ParallelExperiment }))),
  troubleshoot: lazy(() => import('./Troubleshoot.jsx')),
  binary: lazy(() => import('./BinaryGame.jsx')),
  'logic-gates': lazy(() => import('./LogicGates.jsx')),
  transistor: lazy(() => import('./Transistor.jsx')),
  motherboard: lazy(() => import('./MotherboardExplorer.jsx')),
  'match-hardware': lazy(() => import('./HardwareMatch.jsx')),
  'identify-hardware': lazy(() => import('./IdentifyHardware.jsx')),
  compatibility: lazy(() => import('./Compatibility.jsx')),
  'build-pc': lazy(() => import('./BuildPC.jsx')),
  'repair-pc': lazy(() => import('./RepairPC.jsx')),
  'final-mission': lazy(() => import('./FinalMission.jsx')),
};
