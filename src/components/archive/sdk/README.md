# OSIRIS archive signal adapter
First-party runtime subset from OSIRIS UI SDK v0.2, maintained by Disk Darián.

The archive retains its original recovery pacing, block glyphs, font, phosphor palette and terminal grammar. The shared readout supplies a semantic meter, bounded segmented math, and a stable percentage display. The existing archive component owns timing and completion; reduced motion avoids an unnecessary animated delay.

This subset has no new package dependencies. It uses the site's installed React version; it does not expose the private SDK's gallery, catalog, or remaining components. Update the vendored two JS modules together from a reviewed SDK revision. The TypeScript declarations mirror their public interfaces. No separate redistribution license is granted.

Rollback: revert this integration commit; the prior SignalQuality component is restored without changing archive data or routes.
