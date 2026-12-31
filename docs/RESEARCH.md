# Research notes (December 2026)

Early research before the platform idea. Useful for researcher mode and signature features. A targeted search, not a systematic review.

## Gaps found

| Gap | Evidence | Opportunity |
| --- | --- | --- |
| Reliability is often weak | 889 public datasets: 30% below .80 (lenient), about 52% (strict). [Lee 2026, preprint](https://arxiv.org/pdf/2608.06806) | Show how measurement choices change conclusions |
| Classic cognitive tasks rank people poorly | Test-retest of seven tasks 0 to .82. [Hedge et al. 2018](https://orca.cardiff.ac.uk/id/eprint/102138/) | Design tasks around individual differences |
| Language models are doubtful stand-ins for people | After meaning-changing edits, human ratings of old and new items correlated .54, GPT-4's .99. [Schröder et al., preprint](https://arxiv.org/pdf/2508.06950) | Test a simulation before trusting it |
| Item wording predicts only part of responses | Similarity correlated .46 with responses from 874,434 people; reverse-keyed items handled badly. [Yanitski and Westbury 2026, preprint](https://arxiv.org/pdf/2610.37494) | Find where meaning and behaviour diverge |
| Text methods mostly tested in English | [Italian extension](https://www.sciencedirect.com/science/article/pii/S2590260126000196) | Indian languages and samples |
| Online data may not be human | AI agents 6 to 41% of responses across platforms. [PNAS 2026 commentary](https://www.pnas.org/doi/10.1073/pnas.2631482123) | Auditable data-quality checks |
| Indian measurement is thin | [Review](https://pmc.ncbi.nlm.nih.gov/articles/PMC11534126/) | Validation tooling |

- Triguna (sattva, rajas, tamas): treat the three-factor structure as a hypothesis. A [short-scale study](https://www.ovid.com/jnls/ijcp/fulltext/10.4103/ijcp.ijcp_10_26~psychometric-properties-of-short-nimhans-triguna-scale-self) of 222 said the sample was too small for factor analysis.
- AI helps within limits: embeddings flagged 504 candidate label problems among 459 personality scales ([Wulff and Mata](https://www.nature.com/articles/s41562-024-02089-y)); correlation prediction .59 between items, .83 between scales ([Hommel and Arslan](https://rr.peercommunityin.org/articles/rec?id=990)); LLM scales matched expert internal structure in US samples ([AI-GENIE](https://pubmed.ncbi.nlm.nih.gov/42387105/)).

## Five project ideas considered

1. **Cross-cultural item forecaster:** can wording predict which items behave differently for Indian respondents (DIF)? Risk: it may not.
2. **Measurement multiverse workbench:** would a conclusion survive other defensible scoring choices? Risk: becoming a dashboard over existing packages.
3. **Reliability-first cognitive lab:** how many trials does a task need to compare individuals? Risk: recruiting repeat participants.
4. **Synthetic participant stress tester:** where does a simulated sample stop behaving like people?
5. **Response integrity lab:** which answers came from attentive humans? Risk: false accusations.

The lean at the time was 2 as the engine and 1 as the question. The platform replaced this; the ideas remain candidate researcher-mode features.

## Principles

A good model fit is not validity. AI need not mean a chat model. Renaming factors with Sanskrit terms proves nothing; test whether constructs separate in data. No tool should diagnose individuals.

## Still to check

- Open item-level data with enough Indian respondents ([Open-Source Psychometrics](https://openpsychometrics.org/_rawdata/), [Item Response Warehouse](https://datapages.github.io/irw)).
- A psychology mentor to review constructs and ethics.
- Similar teaching platforms exist ([ZAPS](https://seagull.wwnorton.com/cognition8-resources), [APA Online Psychology Laboratory](https://www.apa.org/monitor/jan08/learning)); do not claim uniqueness without searching again.

## How far sources were checked

Lee, Yanitski and Westbury, and Schröder et al. were read in full or in part. The others were seen as search excerpts only. The Open-Source Psychometrics data page was not checked. Open a source before citing it.
