# Ceylon Trails — Phase 04.5 Interactive Sri Lanka Explorer

## Added
- Interactive SVG district map rendered from GeoJSON at runtime.
- District selection by mouse and keyboard.
- Province filter for all 9 provinces.
- District details panel with illustrative places and image.
- Responsive layout and reduced-motion support.

## Geographic data
The map requests Sri Lanka district boundary GeoJSON from the following repository:
https://github.com/MalakaGu/Sri-lanka-maps/tree/master/discrict_map

Source: MalakaGu / Sri-lanka-maps (district-level GeoJSON). Review the repository README and source metadata for provenance and licensing before production use. The map is an illustrative portfolio demo, not a legal boundary reference.
The boundary file is loaded from GitHub Raw at runtime; an internet connection is required. This is a corrected source URL, not yet a bundled local data asset.

## Runtime dependency
D3 Geo is loaded from jsDelivr in `index.html`:
https://cdn.jsdelivr.net/npm/d3-geo@3

## Important demo notes
- Destination descriptions, suggested places and photos are illustrative portfolio-demo content.
- Verify each destination, image and travel information before using this as a real operator website.
- This is a front-end demo. No enquiries are sent or stored.
- If the remote map data or D3 CDN is unavailable, the map area shows a fallback message.
