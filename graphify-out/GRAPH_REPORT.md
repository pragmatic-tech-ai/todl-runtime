# Graph Report - todl-runtime  (2026-10-11)

## Corpus Check
- 66 files · ~26,906 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 569 nodes · 1359 edges · 15 communities (14 shown, 1 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `247062a7`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ask.ts
- FakeStorage
- IStorage
- IDisposable
- service-provider.ts
- LazyCompositionRoot
- index.ts
- package.json
- ServiceProvider
- compilerOptions
- tsconfig.build.json
- lazy-composition-activate.test.ts
- ObservableCollection
- service-provider.test.ts

## God Nodes (most connected - your core abstractions)
1. `ServiceProvider` - 38 edges
2. `ModuleManifest` - 30 edges
3. `IDisposable` - 29 edges
4. `FakeStorage` - 27 edges
5. `ActivationContext` - 27 edges
6. `ObservableCollection` - 27 edges
7. `Disposable` - 24 edges
8. `ILazyModule` - 23 edges
9. `HostKind` - 23 edges
10. `Signal` - 23 edges

## Surprising Connections (you probably didn't know these)
- `Scope / non-goals` --references--> `Signal`  [INFERRED]
  docs/superpowers/specs/2026-10-01-disposable-foundation-design.md → src/signal.ts
- `Global Constraints` --references--> `ServiceBase`  [INFERRED]
  docs/superpowers/plans/2026-10-02-c2-wave1-settings-runtime.md → src/services/service-base.ts
- `Core primitives` --references--> `IStorage`  [INFERRED]
  README.md → src/storage/storage.ts
- `Consumer impact / rollout` --references--> `CompositeDisposable`  [INFERRED]
  docs/superpowers/specs/2026-10-01-disposable-foundation-design.md → src/signal.ts
- `Core primitives` --references--> `Disposable`  [INFERRED]
  README.md → src/signal.ts

## Import Cycles
- None detected.

## Communities (15 total, 1 thin omitted)

### Community 0 - "ask.ts"
Cohesion: 0.11
Nodes (10): Ask, Choice, ChooseAsk, ConfirmAsk, FileFilter, IPromptService, PickFileAsk, PickFolderAsk (+2 more)

### Community 1 - "FakeStorage"
Cohesion: 0.07
Nodes (20): FakeStorage, normalize(), parentOf(), NodeFsStorage, compareStorageEntries(), FileChange, FileChangeKind, Added (+12 more)

### Community 2 - "IStorage"
Cohesion: 0.12
Nodes (6): Testing, Work tracking, Zero dependencies, single source of truth, copyTree(), IStorage, IStorageProvider

### Community 3 - "IDisposable"
Cohesion: 0.14
Nodes (21): Disposable Foundation Implementation Plan, Global Constraints, Review Focus, Task 1: Primitives — `IDisposable` / `Disposable` / `CompositeDisposable` + `Signal.subscribe`, Task 2: Migrate internal references + exports to `IDisposable`, Task 3: Version bump, build, publish, Background (current state), CompositeDisposable (class) (+13 more)

### Community 4 - "service-provider.ts"
Cohesion: 0.07
Nodes (32): CompositionRoot, HostKind, HostKinds, IModule, Module, ServiceRegistration, ModuleStateKind, Activating (+24 more)

### Community 5 - "LazyCompositionRoot"
Cohesion: 0.06
Nodes (6): CompositionError, CompositionRootBuilder, LazyCompositionRoot, ModuleState, ModuleStateProperty, RootError

### Community 7 - "index.ts"
Cohesion: 0.06
Nodes (28): EnvironmentKey, IEnvironment, OperatingSystem, Linux, MacOS, Other, Windows, PropertyChangedEventArgs (+20 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (33): dependencies, chokidar, description, devDependencies, rimraf, tsx, @types/node, typescript (+25 more)

### Community 9 - "ServiceProvider"
Cohesion: 0.16
Nodes (4): Task 2: Fix `ServiceProvider.registerInstance()` stale-cache bug, providerWith(), isDisposable(), ServiceProvider

### Community 10 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, declaration, esModuleInterop, module, moduleResolution, outDir, rootDir, skipLibCheck (+3 more)

### Community 11 - "tsconfig.build.json"
Cohesion: 0.50
Nodes (3): ./tsconfig.json, exclude, extends

### Community 13 - "lazy-composition-activate.test.ts"
Cohesion: 0.06
Nodes (23): ActivationContext, ModuleCandidate, ModuleEntry, ILazyModule, ModuleManifest, AuditModule, BrokenModule, CountingModule (+15 more)

### Community 14 - "ObservableCollection"
Cohesion: 0.05
Nodes (21): C2 Wave 1 — Settings schema into todl-runtime Implementation Plan, Done when, Global Constraints, Review Focus, Task 1: `SettingDefinition` + `SettingKind` in todl-runtime, Core primitives, @pragmatic-tech-ai/todl-runtime, CollectionChange (+13 more)

### Community 19 - "service-provider.test.ts"
Cohesion: 0.13
Nodes (8): IServiceContainer, Clock, ClockKey, Counter, Keyed, Storage, StorageKey, SubKeyed

## Knowledge Gaps
- **84 isolated node(s):** `Registration`, `BagDocument`, `Added`, `Changed`, `Removed` (+79 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `chokidar` connect `package.json` to `FakeStorage`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `ServiceProvider` connect `ServiceProvider` to `IStorage`, `service-provider.ts`, `LazyCompositionRoot`, `index.ts`, `lazy-composition-activate.test.ts`, `ObservableCollection`, `service-provider.test.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Why does `IStorage` connect `IStorage` to `FakeStorage`, `ObservableCollection`, `index.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `ServiceProvider` (e.g. with `Task 2: Fix `ServiceProvider.registerInstance()` stale-cache bug` and `Core primitives`) actually correct?**
  _`ServiceProvider` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `IDisposable` (e.g. with `Disposable Foundation Implementation Plan` and `Global Constraints`) actually correct?**
  _`IDisposable` has 10 INFERRED edges - model-reasoned connections that need verification._
- **What connects `Registration`, `BagDocument`, `Added` to the rest of the system?**
  _84 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `ask.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.10574712643678161 - nodes in this community are weakly interconnected._