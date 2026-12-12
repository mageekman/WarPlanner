# Rules-content and asset licence audit

This is evidence gathering and implementation review, not a legal opinion that all redistribution is cleared. Current web pages were fetched on December 11, 2026 (Central); no full source pages or official PDFs are republished in this audit.

| Source / material | Evidence | Finding / action |
|---|---|---|
| 40kdc community enrichment | Pinned LICENSE-DATA and README at 6ea813f7706bc9a492026d8b4403af99a965162b | CC BY 4.0 verified for enrichment. Local notice matches upstream terms; visible footer credits Alpaca Software/community contributors, links the licence and describes modifications. Preserve these notices and source links. Third-party rights are not cleared by CC BY. |
| 40kdc schemas | Pinned LICENSE-SCHEMAS / README | CC0 verified for schema content. No blanket inference that every other directory is CC0. |
| 40kdc tools | Pinned LICENSE-TOOLS / README | MIT plus public deployment attribution requirement; exact “Powered by 40kdc-data” text/link already visible. No upstream tools package is a runtime dependency in package.json. Include its notice if substantial tools code is incorporated later. |
| 40kdc core numerical stats / unit data | README licensing table explicitly lists schemas/, data/enrichment/, tools/ but not a separate data/core/ row | Seek upstream clarification of core-data scope; factual mechanics/numbers and protectable expression/selection/database rights require different analysis. Do not label all source content CC BY or public domain by inference. |
| Wahapedia export and consulted pages | Export page says data may be used to research mechanics and develop related interfaces, with credit highly recommended | Some use guidance exists; it is not a blanket licence for all page prose, imagery or underlying GW IP. Existing source credit remains. Review any close copies, bulk exports and planned monetisation separately. |
| Games Workshop official updates/rules | Current warhammer.com/en-US/legal, Terms of Website Use, Downloadable Material Licence and IP Guidelines | Rights reserved; download licence describes personal/non-transferable use and restricts redistribution. Fan guidelines expressly are not formal approval. Current site terms also restrict AI use of site materials; applicability to this project's workflows requires qualified review. Link to official rules rather than redistribute PDFs; independently rewritten descriptions do not automatically establish clearance. |
| LYR summaries and imported provenance | Live schema aggregate: 9,931 shared records; 9,626 have importSource; 7,259 summaryAudit; 0 have non-empty importSource.text | Positive evidence that original prose isn't stored in that text field. It does not prove summaries/conditions/mechanics/importSource.record fields contain no copied expression. Source-URL hosts: Wahapedia 3,968; GitHub 2,916; official updates 718; official assets 5 (other rows may have no sourceUrl). A text-similarity and rights review remains needed for remaining material. |
| App artwork / logo | Tracked hosted assets include LYR/operator-supplied logos and screenshots; no hosted official rulebook PDF found | Record authorship/permission for operator-supplied/generative assets; no image-by-image ownership clearance claimed. Do not introduce official faction symbols/art without reviewing permissions. |
| Supabase SDK | vendor/SUPABASE-LICENSE; package version 2.119.0 | MIT notice is copied by build.py; preserve it. |
| DM Sans and Manrope | google/fonts ofl/dmsans/OFL.txt and ofl/manrope/OFL.txt | SIL Open Font License 1.1 verified; currently served by Google, not self-hosted. Preserve notices if fonts are bundled locally later. |

Sources:
- https://github.com/wn-mitch/40kdc-data/blob/6ea813f7706bc9a492026d8b4403af99a965162b/LICENSE-DATA
- https://github.com/wn-mitch/40kdc-data/blob/6ea813f7706bc9a492026d8b4403af99a965162b/LICENSE-TOOLS
- https://github.com/wn-mitch/40kdc-data/blob/6ea813f7706bc9a492026d8b4403af99a965162b/LICENSE-SCHEMAS
- https://github.com/wn-mitch/40kdc-data/blob/6ea813f7706bc9a492026d8b4403af99a965162b/README.md
- https://creativecommons.org/licenses/by/4.0/ and https://creativecommons.org/licenses/by/4.0/legalcode
- https://wahapedia.ru/wh40k11ed/the-rules/data-export/
- https://www.warhammer.com/en-US/legal
- https://github.com/google/fonts/blob/main/ofl/dmsans/OFL.txt
- https://github.com/google/fonts/blob/main/ofl/manrope/OFL.txt
