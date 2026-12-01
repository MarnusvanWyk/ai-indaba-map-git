# Source-to-model notes

The component combines three planning views from the supplied event PDF:

- **Exhibition floorplan:** numbered stands 1-42, Zone 2 entrance and hall arrangement.
- **Hackathon layout:** food trucks, 10 x 20 m catering, 10 x 15 m hackathon and registration.
- **Floorplan overview:** overall relative site placement, main stage (300 pax), networking space, parking, facilities, field area, catering and safety points.

The model uses metre-like scene units for stable navigation, but only dimensions explicitly printed in the PDF should be treated as stated dimensions. All other geometry is proportionally interpreted for wayfinding and presentation.

## Update - 30 November 2026: aligned to the updated floor plan

All site-level zones were re-positioned from the updated floor plan image at **0.15 scene units per plan pixel**, centred on the site (north = -z). At this scale the exhibition hall keeps its 24 x 25 footprint, so the 42-stand layout inside it is unchanged. `docs/layout-alignment.png` overlays the model footprints (red), walkways (blue) and trees (green) on the plan.

Changes from the previous layout:

- **Moved:** Hackathon (now directly north of the hall), Existing building / kitchen (now south-east of the hall), Main stage (now east of the hall, ~60 m, stage facing west), Zone 3 skills demos (now along the northern boundary over VIP parking), VIP & exhibitor catering tent (directly south of the hall), Catering, Registration (south entrance), Emergency area (south-east corner), Medics, Washing & water, Toilets, Security block, Food trucks, Field area, Exhibitor parking, Tennis courts.
- **Added:** Exit (north boundary) and a second toilet block beside the security block; the 60 m hall-to-stage walkway.
- **Removed:** Networking meeting space (not shown on the updated plan).
- **Not modelled:** the unlabelled purple and grey blocks on the southern edge of the plan.
