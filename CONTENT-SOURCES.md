# Public content sources and review decisions

Reviewed 13 November 2026. Only public portfolio/repository content is used in the website. No private repository content, credentials, account email, local personal material, or conversation logs are included.

| Content | Source | Use |
| --- | --- | --- |
| Name, Bengaluru, CSE, RNSIT, VTU, 2023–2027, public email and social links | [Original portfolio source](https://github.com/JustAthought00/viveksd-portfolio/blob/c83f4d4d15df14e18758ea07d6691450ea04f0a7/index.html) | Preserved public biography and contacts. Removed time-sensitive semester label. Education dates are self-reported, not independently credential-verified. |
| Everforest scope and snapshot date | [README](https://github.com/JustAthought00/everforest-dotfiles/blob/main/README.md) | Personal Arch/Hyprland configuration, modular Lua, menus, snapshot, setup guides. |
| Restoration decisions | [restore.py](https://github.com/JustAthought00/everforest-dotfiles/blob/main/restore.py) | Inspected code: dry-run default, checksums, backups, rollback, refusal to traverse external parent symlinks. |
| Documented validation | [VALIDATION.md](https://github.com/JustAthought00/everforest-dotfiles/blob/main/docs/VALIDATION.md) | Reports documented checks; does not imply these checks were rerun during portfolio work. Fresh Arch install is explicitly untested. |
| Real screenshot artifacts | [Public previews](https://github.com/JustAthought00/everforest-dotfiles/tree/main/docs/previews) | Wallpaper gallery, power controls, clipboard sample entries. No new private desktop captures. |
| Theme/artwork attribution | [CREDITS.md](https://github.com/JustAthought00/everforest-dotfiles/blob/main/docs/CREDITS.md) | Linked adjacent to the feature. No ownership claim over Hyprland, upstream themes, or wallpaper artwork. |
| GTA scope and teammates | [README](https://github.com/JustAthought00/gta-rnsit-project/blob/main/README.md) | Team-built skill exchange, activities, profiles, conversations. Team nature also confirmed by owner during review. No specific feature ownership or usage outcomes assigned to Vivek. |
| Resume screener | [README](https://github.com/JustAthought00/AI-Resume-Screener/blob/main/README.md), [job_matcher.py](https://github.com/JustAthought00/AI-Resume-Screener/blob/main/job_matcher.py) | TF–IDF/cosine similarity, skill overlap, optional embeddings. Explicitly experimental; no hiring-quality or success metrics. |

## Positioning

Software development is the umbrella, with web, Python/NLP, and Linux tooling as demonstrated interests. Availability reflects the owner's request to appeal to internships, early-career software roles, freelance work, and AI/ML opportunities.

Everforest is the feature because its public repository provides actual artifacts, implementation choices, and explicit validation notes. GTA remains a substantial secondary team project. Its exact individual contributions can be added once confirmed.

The original placeholder AI assistant and unpublished blog cards were removed. Event Management Dashboard and Customer Data Manager were not promoted because their links pointed to a misspelled profile rather than verifiable project repositories. Original generic stack cards are replaced by a smaller contextual toolkit.

## Owner review

- Confirm education dates and current availability before production.
- Confirm `vivek@viveksd.dev` is monitored; address retained from the public site, delivery not tested.
- LinkedIn and X destinations are preserved from the public baseline, but their reachability could not be checked here.
- Supply specific GTA contributions if desired; current copy credits the full team without assigning components.
- No résumé or separate published articles were found in the public portfolio. Neither has been invented.

## Infrastructure limits

The live domain was attempted through browser and two web tools; it could not be retrieved in this session. Baseline UI findings therefore come from source inspection, not desktop/mobile screenshots. Source showed hidden mobile navigation, repeated card grids, missing project artifacts, a misspelled GitHub handle, browser-side Babel, and a form that displayed success without any submission.
