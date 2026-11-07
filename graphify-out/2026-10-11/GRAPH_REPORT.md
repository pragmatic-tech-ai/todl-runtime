# Graph Report - todl-runtime  (2026-10-10)

## Corpus Check
- 65 files · ~26,867 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 568 nodes · 1355 edges · 17 communities (16 shown, 1 thin omitted)
- Extraction: 92% EXTRACTED · 8% INFERRED · 0% AMBIGUOUS · INFERRED: 106 edges (avg confidence: 0.9)
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `e1dcde68`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- ask.ts
- FakeStorage
- IStorage
- IDisposable
- service-provider.ts
- LazyCompositionRoot
- IPropertyBag
- index.ts
- package.json
- ServiceProvider
- compilerOptions
- tsconfig.build.json
- lazy-composition-activate.test.ts
- Observable
- ObservableCollection
- service-provider.test.ts

## God Nodes (most connected - your core abstractions)
1. `ServiceProvider` - 38 edges
2. `ModuleManifest` - 30 edges
3. `IDisposable` - 29 edges
4. `ObservableCollection` - 27 edges
5. `ActivationContext` - 27 edges
6. `FakeStorage` - 27 edges
7. `Disposable` - 24 edges
8. `HostKind` - 23 edges
9. `ILazyModule` - 23 edges
10. `Signal` - 23 edges

## Surprising Connections (you probably didn't know these)
- `Scope / non-goals` --references--> `Signal`  [INFERRED]
  docs/superpowers/specs/2026-10-01-disposable-foundation-design.md → src/signal.ts
- `Global Constraints` --references--> `ObservableCollection`  [INFERRED]
  docs/superpowers/plans/2026-10-02-c2-wave1-settings-runtime.md → src/collections/observable-collection.ts
- `Task 1: `SettingDefinition` + `SettingKind` in todl-runtime` --references--> `ObservableCollection`  [INFERRED]
  docs/superpowers/plans/2026-10-02-c2-wave1-settings-runtime.md → src/collections/observable-collection.ts
- `Task 1: `SettingDefinition` + `SettingKind` in todl-runtime` --references--> `PropertyChangedEventArgs`  [INFERRED]
  docs/superpowers/plans/2026-10-02-c2-wave1-settings-runtime.md → src/observable.ts
- `Core primitives` --references--> `PropertyChangedEventArgs`  [INFERRED]
  README.md → src/observable.ts

## Import Cycles
- None detected.

## Communities (17 total, 1 thin omitted)

### Community 0 - "ask.ts"
Cohesion: 0.11
Nodes (10): Ask, Choice, ChooseAsk, ConfirmAsk, FileFilter, IPromptService, PickFileAsk, PickFolderAsk (+2 more)

### Community 1 - "FakeStorage"
Cohesion: 0.06
Nodes (20): FakeStorage, normalize(), parentOf(), NodeFsStorage, compareStorageEntries(), FileChange, FileChangeKind, Added (+12 more)

### Community 2 - "IStorage"
Cohesion: 0.14
Nodes (5): Testing, Work tracking, Zero dependencies, single source of truth, copyTree(), IStorage

### Community 3 - "IDisposable"
Cohesion: 0.14
Nodes (21): Disposable Foundation Implementation Plan, Global Constraints, Review Focus, Task 1: Primitives — `IDisposable` / `Disposable` / `CompositeDisposable` + `Signal.subscribe`, Task 2: Migrate internal references + exports to `IDisposable`, Task 3: Version bump, build, publish, Background (current state), CompositeDisposable (class) (+13 more)

### Community 4 - "service-provider.ts"
Cohesion: 0.08
Nodes (30): CompositionRoot, HostKind, HostKinds, IModule, Module, ServiceRegistration, ModuleStateKind, Activating (+22 more)

### Community 5 - "LazyCompositionRoot"
Cohesion: 0.06
Nodes (6): CompositionError, CompositionRootBuilder, LazyCompositionRoot, ModuleState, ModuleStateProperty, RootError

### Community 6 - "IPropertyBag"
Cohesion: 0.27
Nodes (3): IPropertyBag, DurableApplicationStore, Tracked

### Community 7 - "index.ts"
Cohesion: 0.07
Nodes (24): EnvironmentKey, IEnvironment, OperatingSystem, Linux, MacOS, Other, Windows, PropertyChangedEventArgs (+16 more)

### Community 8 - "package.json"
Cohesion: 0.06
Nodes (33): dependencies, chokidar, description, devDependencies, rimraf, tsx, @types/node, typescript (+25 more)

### Community 9 - "ServiceProvider"
Cohesion: 0.15
Nodes (5): Task 2: Fix `ServiceProvider.registerInstance()` stale-cache bug, providerWith(), describeToken(), isDisposable(), ServiceProvider

### Community 10 - "compilerOptions"
Cohesion: 0.17
Nodes (11): compilerOptions, declaration, esModuleInterop, module, moduleResolution, outDir, rootDir, skipLibCheck (+3 more)

### Community 11 - "tsconfig.build.json"
Cohesion: 0.50
Nodes (3): ./tsconfig.json, exclude, extends

### Community 13 - "lazy-composition-activate.test.ts"
Cohesion: 0.06
Nodes (24): ActivationContext, ModuleCandidate, ModuleEntry, ILazyModule, ModuleManifest, AuditModule, BrokenModule, CountingModule (+16 more)

### Community 14 - "Observable"
Cohesion: 0.07
Nodes (19): C2 Wave 1 — Settings schema into todl-runtime Implementation Plan, Done when, Global Constraints, Review Focus, Task 1: `SettingDefinition` + `SettingKind` in todl-runtime, Core primitives, @pragmatic-tech-ai/todl-runtime, Observable (+11 more)

### Community 15 - "ObservableCollection"
Cohesion: 0.11
Nodes (4): CollectionChange, CollectionChangeListener, IReadOnlyObservableCollection, ObservableCollection

### Community 19 - "service-provider.test.ts"
Cohesion: 0.13
Nodes (8): IServiceContainer, Clock, ClockKey, Counter, Keyed, Storage, StorageKey, SubKeyed

## Knowledge Gaps
- **84 isolated node(s):** `name`, `version`, `license`, `description`, `type` (+79 more)
  These have ≤1 connection - possible missing edges or undocumented components. (Counts symbols only; 190 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **1 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `chokidar` connect `package.json` to `FakeStorage`?**
  _High betweenness centrality (0.106) - this node is a cross-community bridge._
- **Why does `ServiceProvider` connect `ServiceProvider` to `FakeStorage`, `service-provider.ts`, `LazyCompositionRoot`, `index.ts`, `lazy-composition-activate.test.ts`, `Observable`, `service-provider.test.ts`?**
  _High betweenness centrality (0.071) - this node is a cross-community bridge._
- **Why does `IStorage` connect `IStorage` to `FakeStorage`, `IPropertyBag`, `Observable`, `index.ts`?**
  _High betweenness centrality (0.062) - this node is a cross-community bridge._
- **Are the 2 inferred relationships involving `ServiceProvider` (e.g. with `Task 2: Fix `ServiceProvider.registerInstance()` stale-cache bug` and `Core primitives`) actually correct?**
  _`ServiceProvider` has 2 INFERRED edges - model-reasoned connections that need verification._
- **Are the 10 inferred relationships involving `IDisposable` (e.g. with `Disposable Foundation Implementation Plan` and `Global Constraints`) actually correct?**
  _`IDisposable` has 10 INFERRED edges - model-reasoned connections that need verification._
- **Are the 2 inferred relationships involving `ObservableCollection` (e.g. with `Global Constraints` and `Task 1: `SettingDefinition` + `SettingKind` in todl-runtime`) actually correct?**
  _`ObservableCollection` has 2 INFERRED edges - model-reasoned connections that need verification._
- **What connects `name`, `version`, `license` to the rest of the system?**
  _84 weakly-connected nodes found - possible documentation gaps or missing edges._