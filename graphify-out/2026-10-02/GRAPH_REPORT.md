# Graph Report - todl-runtime  (2026-10-02)

## Corpus Check
- 52 files · ~23,363 words
- Verdict: corpus is large enough that graph structure adds value.
- Unclassified: 4 file(s) not represented in the graph (top: (none) 4)

## Summary
- 102 nodes · 113 edges · 4 communities (1 shown, 3 thin omitted)
- Extraction: 100% EXTRACTED · 0% INFERRED · 0% AMBIGUOUS
- Token cost: 0 input · 0 output

## Graph Freshness
- Built from commit: `590b8d0d`
- Run `git rev-parse HEAD` and compare to check if the graph is stale.
- Run `graphify update .` after code changes (no API cost).

## Community Hubs (Navigation)
- SettingDefinition
- SettingKind

## God Nodes (most connected - your core abstractions)
1. `SettingDefinition` - 12 edges
2. `SettingKind` - 9 edges
3. `Boolean` - 1 edges
4. `Number` - 1 edges
5. `Choice` - 1 edges
6. `FilePath` - 1 edges

## Surprising Connections (you probably didn't know these)
- None detected - all connections are within the same source files.

## Import Cycles
- None detected.

## Communities (4 total, 3 thin omitted)

### Community 3 - "SettingKind"
Cohesion: 0.29
Nodes (7): SettingKind, Boolean, Choice, Color, FilePath, Number, String

## Knowledge Gaps
- **6 isolated node(s):** `Boolean`, `Number`, `String`, `Choice`, `Color` (+1 more)
  These have ≤1 connection - possible missing edges. (Counts symbols only; 92 node(s) total have ≤1 connection when file, concept and rationale nodes are included.)
- **3 thin communities (<3 nodes) omitted from report** — run `graphify query` to explore isolated nodes.

## Suggested Questions
_Questions this graph is uniquely positioned to answer:_

- **Why does `SettingDefinition` connect `SettingDefinition` to `index.ts`, `setting-definition.test.ts`?**
  _High betweenness centrality (0.178) - this node is a cross-community bridge._
- **Why does `SettingKind` connect `SettingKind` to `index.ts`, `setting-definition.test.ts`?**
  _High betweenness centrality (0.122) - this node is a cross-community bridge._
- **What connects `Boolean`, `Number`, `String` to the rest of the system?**
  _6 weakly-connected nodes found - possible documentation gaps or missing edges._
- **Should `index.ts` be split into smaller, more focused modules?**
  _Cohesion score 0.02631578947368421 - nodes in this community are weakly interconnected._