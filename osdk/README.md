<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-avatar — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-avatar-v1`
- **Display Name**: Itonami Avatar Compositing Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiAvatarCompositingToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiAvatarCompositingToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `SohPersona` (PK: `entityId`) — Registered persona record for the avatar actor (ソウ, 衣装師 — costumer). Encapsulates the persona.edn contract, stylistic constraints, and containment boundaries that govern all downst
- `VrmAsset` (PK: `entityId`) — A versioned VRM-format avatar asset produced by the compositing pipeline. Tracks source provenance, mesh integrity, and governor admission state.
- `CosciTournament` (PK: `entityId`) — A tournament round where multiple sealed intelligence candidates compete to produce the optimal compositing decision. Tournaments are launched per persona and produce ranked candid
- `AssetGovernorRecord` (PK: `entityId`) — An independent governor verdict record that adjudicates whether a VRM asset passes containment checks. Governors operate outside the sealed intelligence boundary.
- `MurakumoJob` (PK: `entityId`) — An asynchronous, minutes-scale generation job managed by the durable outer loop (lease/tick/budget pattern). Murakumo jobs handle long-running compositing work that cannot be inter
- `LedgerEntry` (PK: `entityId`) — An append-only ledger entry recording a governed action within the containment pattern. Entries are immutable once written and provide the audit trail for sealed intelligence ⊣ gov
