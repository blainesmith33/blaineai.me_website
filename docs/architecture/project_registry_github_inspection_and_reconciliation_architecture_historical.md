# blaineai.me — Project Registry, GitHub Inspection & Reconciliation Architecture (Historical Recovery)

## Source and status

Recovered from `extracted_chats/Blaineai.me Project Evolution_6a3d6221-fc44-83e8-8282-072b95f86aeb.md`, principally lines 4339–6058, including the November/December 2026 discussion of website direction, project registry, GitHub integration, public inspection, repository reconciliation, and README/status audits.

**Artifact classification:** Historical architecture proposal and requirements synthesis. It preserves the user's direction and the assistant's proposed architecture from that conversation. It is not evidence that these capabilities have been implemented, nor does it silently promote every recommendation to an approved current specification. Validate all current repository counts, project names, maturity claims, local paths, and priorities against the latest source repositories before publication or implementation.

---

## 1. Core purpose: the website translates and exposes actual work

blaineai.me should help a visitor understand and inspect the work itself, not merely read project titles or marketing descriptions. This is especially relevant to people evaluating the work for funding, collaboration, research, or organizational support.

The website is intended to translate the underlying material into an accessible experience while preserving source fidelity:

- Explain what a project is, why it exists, and what problem it addresses.
- Explain how it works, including architecture, governing principles, components, and workflows.
- Show what actually exists: documents, code, demonstrations, tests, validation, and artifacts.
- State what remains unfinished, known limitations, dependencies, and future work.
- Link important claims to the supporting source material.
- Distinguish concepts, research, governance frameworks, specifications, prototypes, integrated software, and operational applications.

A project consisting only of a README still deserves an accurate and useful presentation. A project consisting of charters and governance documents should explain its mission, principles, authority model, responsibilities, and decision processes. A project with architecture and specifications should expose its components, workflows, requirements, and boundaries. A project with working software may offer a genuine demonstration or downloadable tool.

The website is the translation and inspection layer; GitHub remains the technical evidence and source repository. The website must not make a project appear more complete than the evidence supports.

## 2. Complete project registry

The proposed registry accounts for every project, not merely projects currently selected for public display.

It must accommodate:
- README-only project definitions.
- Research initiatives.
- Charters and governance frameworks.
- Architecture and specification projects.
- Software under development.
- Functional applications.
- Archived or discontinued projects.

Important relationship rule: a project is not necessarily identical to a repository. One project may span multiple repositories, and one repository may contain multiple distinct projects or programs. The registry must represent those relationships explicitly rather than assuming a one-to-one mapping.

The registry is the inventory and project-profile layer. It should be independent of the website's visual presentation.

## 3. Publication controls are independent of project existence

A project can exist in the registry without being publicly visible. The historical proposal identified these publication states:

| State | Intended website behavior |
|---|---|
| Hidden | Retained in the registry; not displayed to visitors |
| Under construction | Displays an approved public placeholder |
| Public | Appears in the project directory with its appropriate presentation |
| Featured | Also appears in prominent website sections |
| Archived | Retained for historical reference if publication is approved |

Distinguish three different administrative operations:

- **Hide:** retain the record and history, but stop displaying it.
- **Archive:** retain its record and history, optionally showing it in an archive.
- **Remove:** remove its entry from the website registry. This does not delete the GitHub repository.

Private repository handling is a strict boundary. A private repository must never have its contents exposed through the public website. An under-construction page may contain only information explicitly approved for public release; it must not reveal private README contents, internal documents, repository links, or sensitive metadata. Private repository metadata must not be assumed safe for publication.

## 4. Shared project framework, specialized presentations

Avoid one rigid project template that every project must fill out. Use a shared foundation with project-specific presentation modules.

**Common project foundation**
- Identity and purpose.
- Project classification and relationships.
- Current status and maturity.
- History and significant milestones.
- Publication visibility.
- Approved source references and provenance.
- Limitations and uncertainty.

**Optional presentation modules**
- Research: questions, findings, evidence, methodology, sources.
- Governance: charters, principles, authority, responsibilities, processes.
- Architecture: components, interfaces, workflows, schemas, requirements.
- Software: features, demonstrations, tests, releases, downloads.
- Other modules as justified by the project's actual nature: interactive demonstrations, technical documentation, milestones, contributions, development needs, related projects.

A project may use multiple modules. The presentation should reflect the substance that exists, not force the project into a software-product shape.

## 5. Project lifecycle and maturity-aware access

The historical discussion proposed a progression that can be used to organize access to projects:

1. **Documented system:** purpose, governing documents, architecture, requirements, authority boundaries, intended functionality.
2. **Demonstrable system:** inspectable examples, workflows, prototypes, and explanations.
3. **Functional system:** software performs actual operations.
4. **Accessible application:** appropriate interface, deployment model, user documentation, security controls, and possible integrations.
5. **Ecosystem integration:** defined interfaces, shared data structures, and controlled interactions with other blAIne components.

This is a descriptive lifecycle model, not a mandatory linear certification ladder. Reaching a later stage must not erase the governing documents and development history from earlier stages. A project should be accessible at the level of maturity it has actually achieved.

For public demonstrations:
- Live functionality must be genuinely executable.
- Recorded or prerecorded walkthroughs must be labelled as such.
- Simulated demonstrations must be clearly identified as simulations.
- Controlled examples must not imply a production deployment.
- Execution location should fit the system: local browser, downloadable application, hosted backend, or other appropriate model. Do not force every project into one hosting architecture.

## 6. Functional GitHub repositories and integrations

The conversation distinguished GitHub's capabilities from a continuously running application host.

Potential GitHub-backed capabilities include:
- Repository source and structured data.
- GitHub Actions for tests, documentation validation, report generation, project-index updates, and approved workflows.
- GitHub Pages for static interactive interfaces and browser-based applications.
- APIs and integrations for controlled repository operations.
- Scripts, schemas, rules, and test fixtures that process information and produce inspectable outputs.

Ordinary GitHub hosting does not itself provide an unrestricted continuously running backend or arbitrary persistent database. Systems needing those capabilities require additional infrastructure.

Security requirements include scoped workflow permissions, protected secrets, explicit authorization for consequential operations, and clear boundaries between public inspection and privileged repository actions.

A possible common repository structure was discussed:
- `README.md`: human-readable introduction.
- `governance/`: governing principles and authority boundaries.
- `architecture/`: system design and component relationships.
- `requirements/`: intended and required behavior.
- `application/`: implementation.
- `interfaces/`: inputs, outputs, and integrations.
- `tests/`: verification.
- `.github/workflows/`: automation.
- Website/application metadata: approved public project information.

Not every repository needs every directory. The structure should follow the project rather than create unnecessary bureaucracy.

## 7. Website project-inspection experience

A project page should allow visitors to move between understanding, implementation, demonstration, evidence, and maturity without needing to reverse-engineer GitHub.

Potential inspection capabilities:
- Plain-language purpose and problem statement.
- Architecture and workflow diagrams.
- Browse approved governing documents, specifications, schemas, and source references.
- Inspect real artifacts and example outputs.
- Interactive demonstrations when genuine functionality exists.
- Guided walkthroughs when live execution is not yet appropriate.
- Development record and milestone history.
- Capability-by-capability status with links to supporting evidence.
- Known limitations, incomplete integrations, dependencies, and next steps.
- Contribution and collaboration information where approved.

The discussion suggested Chat Archive Extractor, CICS, and AGAS as examples of different inspection patterns: a usable utility, an implemented technical system, and a research initiative. Those were historical candidates, not a current mandated implementation order.

## 8. Repository discovery and reconciliation — prerequisite

Before constructing the registry from repository metadata, the conversation established a read-only reconciliation prerequisite. The objective is to determine what exists, where it exists, which versions contain which work, and what requires a decision. It is not to blindly synchronize repositories.

The inventory should compare:
- Every local Git repository in designated storage locations.
- Every repository in the connected GitHub account, including private repositories for authorized internal assessment.
- Local-to-remote identity using remote URLs and repository identity, not folder names alone.
- Branches, tags, commits, and default branches.
- Local commits not pushed and remote commits not pulled.
- Diverged histories.
- Tracked modifications and untracked files.
- Ignored files and relevant project contents.
- Submodules and repository metadata where applicable.
- Local-only and GitHub-only repositories.
- Repository visibility.

The initial phase should be non-destructive. Codex may discover, inspect, compare, and report. It must not merge, overwrite, delete, commit, push, or otherwise mutate repositories without explicit approval. Preserve the initial state and evidence needed to trace later changes. The historical conversation also states an SSH-only GitHub requirement; confirm that requirement against current project instructions before executing any repository operations.

## 9. README inventory and documentation-to-reality audit

README presence and accuracy are separate audit dimensions.

For every repository, establish:
- Whether a root README exists.
- Whether subdirectory READMEs exist.
- Whether other primary project documents serve the same role.
- Whether documentation is current, incomplete, outdated, missing, or contradictory.
- Whether the README identifies the correct project and describes the actual repository contents.
- Whether significant implementation details are documented elsewhere but missing from the README.

Compare documented claims with repository evidence. Relevant evidence includes source code, executable entry points, dependencies, configuration, execution paths, test files and configuration, actual test runs, integration paths, deployment configuration, reproducible validation results, and operational evidence.

The historical discussion proposed these distinct status concepts:
- **Documented:** described in project materials.
- **Designed:** architecture or specifications established.
- **Implemented:** corresponding code or artifacts exist.
- **Integrated:** components are connected through actual execution paths.
- **Tested:** tests have been executed.
- **Validated:** supporting evidence establishes the claimed behavior.
- **Operational:** capability is demonstrably usable in its intended environment.

These are independent dimensions, not necessarily a single linear ladder. A component may be implemented but untested; a tested component may not be integrated into the complete system.

The discrepancy report must distinguish:
- Confirmed discrepancies.
- Claims that could not be verified.
- Missing evidence.
- Documentation omissions.
- Genuine implementation gaps.

Do not automatically rewrite READMEs to make projects appear more complete. Produce evidence-backed findings and proposed corrections for review. Also, absence of code is not proof that a project has no substantive work: governance, research, requirements, architecture, and other non-software deliverables must be assessed according to the project's intended nature.

## 10. Initial reconciliation deliverables

The historical conversation defined five core audit records:

1. Repository inventory — all local and GitHub repositories and their relationships.
2. Synchronization report — local/remote differences and outstanding changes.
3. README inventory — documentation presence, location, and coverage.
4. Project status assessment — actual development state based on repository evidence.
5. Documentation discrepancy report — differences between documented and verified status.

Each finding should include evidence, source location, assessment date, and verification method.

The broader proposed sequence was:
1. Repository discovery.
2. Reconciliation.
3. Project analysis and evidence-backed project profiles.
4. Registry data model and management capabilities.
5. Website implementation and adaptive project pages.
6. Private administration for adding, hiding, publishing, and archiving.
7. Genuine demonstrations and inspectable workflows.

The first Codex assignment was explicitly recommended to be a read-only repository discovery and reconciliation audit, not website development.

## 11. Provenance and editorial governance

The website should preserve distinctions between:
- Current ecosystem and historical evolution.
- Active projects and superseded concepts.
- Projects, repositories, programs, frameworks, infrastructure, and applications.
- Publicly approved facts and internal material.
- Source facts and editorial interpretation.
- Documented claims and verified implementation.
- Live, prerecorded, and simulated demonstrations.

The registry and publication system should not automatically publish every repository, private content, or unreviewed status claims. Public-facing summaries are curated interpretations supported by source evidence; they are not replacements for the source records.

---

## Historical implementation candidates and caveats

The source conversation discussed using Chat Archive Extractor as an early end-to-end example, because it could demonstrate documentation, working extraction functionality, an interface, public access, GitHub evidence, and a reusable project pattern. This was a recommendation, not an approved current milestone.

It also recorded a historical GitHub review with repository counts, README counts, project maturity assessments, and example discrepancies. Those figures and claims are a dated snapshot from that conversation and must not be reused as current status without a fresh audit.

## Explicitly not established by this recovery

The source conversation proposed creating a blaineai.me Experience Charter and later defining the project registry data model. It did not, in the recovered portion, provide a completed approved Experience Charter or a fully specified validated registry schema. These remain candidate deliverables to locate in other historical material or explicitly create and approve later.

The source does not establish that the proposed project registry, administration interface, GitHub synchronization, automated status reconciliation, or public inspection environment has been implemented.
