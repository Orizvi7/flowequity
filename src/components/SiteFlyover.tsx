/**
 * Virtual drone flyover of the north crest.
 * The 3D viewer is a static page in public/flyover/ (three.js, USGS 3DEP terrain,
 * LA County parcel lines). Embedded here in its compact mode.
 * Not a survey, an approved building area, or a guarantee of buildability.
 */
export function SiteFlyover() {
  return (
    <section aria-label="North crest flyover" className="bg-[#14201B] text-[#C9D3CC] px-6 lg:px-12 py-16">
      <div className="max-w-7xl mx-auto">
        <p className="text-[11px] font-mono uppercase tracking-[0.25em] text-[#C9A36A] mb-2">Flyover · virtual preview</p>
        <h2 className="text-3xl lg:text-5xl font-light text-[#F6F3EC] mb-4">The north crest, from the air</h2>
        <p className="max-w-3xl text-sm lg:text-base mb-6">
          A virtual drone flight over the crest at the north end of the property, next to the Moraga Drive access. The gold area is the
          acreage the listing broker circled as potentially buildable, which measures about 11 acres as drawn on the county parcel lines.
          Terrain is USGS elevation data at true scale. Drag to look around.
        </p>
        <div className="border border-white/10 overflow-hidden">
          <iframe
            src="/flyover/index.html?embed=1"
            title="1 Senderos Canyon north crest flyover"
            className="w-full h-[78vh] min-h-[560px] block bg-black"
            loading="lazy"
          />
        </div>
        <div className="mt-4 flex flex-wrap gap-4 text-xs uppercase tracking-[0.2em]">
          <a href="/flyover/index.html" target="_blank" rel="noopener" className="text-[#C9A36A] hover:underline">Open full screen</a>
          <a href="/flyover/senderos_crest_flyover.kml" download className="hover:text-[#C9A36A]">Google Earth tour (KML)</a>
          <a href="/flyover/senderos_crest_litchi.csv" download className="hover:text-[#C9A36A]">Drone mission (Litchi CSV)</a>
        </div>
        <p className="mt-4 text-xs text-neutral-500 max-w-3xl">
          Illustrative only. The outline comes from a hand-drawn broker map fitted to LA County parcel data; it is not a survey, a
          geotechnical finding, or an approved building area. Any real drone flight needs a Part 107 pilot, airspace clearance,
          the owner&rsquo;s permission and a FilmLA permit.
        </p>
      </div>
    </section>
  );
}
