# Graph Report - todl-runtime  (2026-10-03)

## Corpus Check
- 52 files · ~23,645 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 143 nodes · 195 edges · 8 communities (3 shown, 5 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `d7218c5c`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SettingDefinition
- SettingKind
- service-provider.test.ts
- service-provider.ts
- ServiceProvider
- IServiceContainer
- IServiceProvider

## God Nodes (most connected - your core abstractions)
1. `ServiceProvider` - 18 edges
2. `SettingDefinition` - 12 edges
3. `IServiceContainer` - 10 edges
4. `SettingKind` - 9 edges
5. `IServiceProvider` - 7 edges
6. `ServiceLifetime` - 6 edges
7. `ServiceKey` - 5 edges
8. `isDisposable()` - 3 edges
9. `describeToken()` - 3 edges
10. `ServiceConstructor` - 2 edges

## Surprising Connections (you probably didn't know these)
- `ServiceProvider` --implements--> `IServiceProvider`  [EXTRACTED]
  src/services/service-provider.ts → src/services/service-provider.ts  _Bridges community 7 → community 5_
- `ServiceProvider` --implements--> `IServiceContainer`  [EXTRACTED]
  src/services/service-provider.ts → src/services/service-provider.ts  _Bridges community 6 → community 5_

## Import Cycles
- None detected.

## Communities (8 total, 5 thin omitted)

### Community 2 - "SettingKind"
Cohesion: 0.16
Nodes (7): SettingKind, Boolean, Choice, Color, FilePath, Number, String

### Community 3 - "service-provider.test.ts"
Cohesion: 0.21
Nodes (7): Clock, ClockKey, Counter, Keyed, Storage, StorageKey, SubKeyed

### Community 4 - "service-provider.ts"
Cohesion: 0.15
Nodes (10): describeToken(), Registration, ServiceConstructor, ServiceFactory, ServiceKey, ServiceLifetime, Scoped, Singleton (+2 more)

## Knowledge Gaps
- **12 isolated node(s):** `Singleton`, `Transient`, `Scoped`, `Registration`, `ClockKey` (+7 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 96 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **5 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `ServiceProvider` connect `ServiceProvider` to `index.ts`, `service-provider.test.ts`, `service-provider.ts`, `IServiceContainer`, `IServiceProvider`?**
  _High betweenness centrality (0.184) - this node is a cross-community bridge._
- **Why does `SettingDefinition` connect `SettingDefinition` to `index.ts`, `SettingKind`?**
  _High betweenness centrality (0.125) - this node is a cross-community bridge._
- **Why does `IServiceContainer` connect `IServiceContainer` to `index.ts`, `service-provider.test.ts`, `service-provider.ts`, `ServiceProvider`?**
  _High betweenness centrality (0.095) - this node is a cross-community bridge._
- **What connects `Singleton`, `Transient`, `Scoped` to the rest of the system?**
  _12 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.03125 - nodes in this community are weakly interconnected._