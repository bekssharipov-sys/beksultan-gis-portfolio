export default function PortfolioWebsite() {
  const projects = [
    {
      title: "Suusamyr Valley NDVI & Land Degradation Study",
      description:
        "18-year Landsat-based vegetation and land degradation analysis using NDVI, land cover classification, and correlation analysis.",
      tags: ["Landsat", "NDVI", "Remote Sensing", "Land Cover"],
    },
    {
      title: "Hydrology & Watershed Analysis",
      description:
        "DEM processing, watershed delineation, river network extraction, and hydrological GIS analysis for mountain environments.",
      tags: ["DEM", "Hydrology", "ArcGIS Pro", "Watersheds"],
    },
    {
      title: "Humanitarian GIS Assessment",
      description:
        "Spatial analysis and mapping for humanitarian impact assessment and environmental vulnerability analysis.",
      tags: ["GIS Mapping", "Spatial Analysis", "ACTED"],
    },
    {
      title: "Glacier & Water Resource Mapping",
      description:
        "Mapping glaciers, rivers, and water resources across Central Asian mountainous regions using GIS and remote sensing tools.",
      tags: ["Glaciers", "Remote Sensing", "Water Resources"],
    },
  ];

  const skills = [
    "ArcGIS Pro",
    "QGIS",
    "Google Earth Engine",
    "Remote Sensing",
    "Hydrology Analysis",
    "DEM Processing",
    "Spatial Analysis",
    "Watershed Delineation",
    "GeoServer",
    "Leaflet",
    "ENVI",
    "SNAP",
  ];

  return (
    <div className="min-h-screen bg-slate-950 text-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-800">
        <div className="absolute inset-0 bg-gradient-to-br from-sky-900/30 via-slate-950 to-emerald-900/20" />

        <div className="relative max-w-6xl mx-auto px-6 py-24">
          <div className="max-w-3xl">
            <p className="text-sky-400 text-sm uppercase tracking-[0.3em] mb-4">
              GIS • Remote Sensing • Hydrology
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Beksultan Sharipov
            </h1>

            <p className="text-xl text-slate-300 leading-relaxed mb-8">
              GIS & Remote Sensing Analyst focused on hydrology,
              glacier monitoring, environmental GIS, and mountain
              watershed analysis in Central Asia.
            </p>

            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-6 py-3 rounded-2xl bg-sky-500 hover:bg-sky-400 transition font-medium"
              >
                View Projects
              </a>

              <a
                href="#contact"
                className="px-6 py-3 rounded-2xl border border-slate-700 hover:border-slate-500 transition font-medium"
              >
                Contact
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* About */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl font-bold mb-6">About Me</h2>

            <p className="text-slate-300 leading-relaxed mb-4">
              I am an environmental GIS specialist from Kyrgyzstan with
              professional experience in hydrology, remote sensing,
              terrain analysis, and environmental monitoring.
            </p>

            <p className="text-slate-300 leading-relaxed mb-4">
              My work combines geospatial technologies with environmental
              science to support watershed analysis, glacier monitoring,
              humanitarian GIS applications, and mountain water-resource
              research.
            </p>

            <p className="text-slate-300 leading-relaxed">
              I am especially interested in applying GIS, remote sensing,
              and geospatial analysis to climate and water-resource
              challenges in mountainous environments.
            </p>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">
            <h3 className="text-2xl font-semibold mb-6">Research Interests</h3>

            <div className="flex flex-wrap gap-3">
              {[
                "Hydrology",
                "Watershed Science",
                "Remote Sensing",
                "Glacier Monitoring",
                "Environmental GIS",
                "Climate & Water Resources",
                "DEM Analysis",
                "Mountain Hydrology",
              ].map((interest) => (
                <span
                  key={interest}
                  className="px-4 py-2 rounded-full bg-slate-800 text-slate-200 text-sm"
                >
                  {interest}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Projects */}
      <section
        id="projects"
        className="bg-slate-900/40 border-y border-slate-800"
      >
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="mb-12">
            <h2 className="text-4xl font-bold mb-4">GIS Projects</h2>
            <p className="text-slate-400 max-w-2xl">
              Selected GIS, hydrology, and remote sensing projects related
              to environmental monitoring, mountain ecosystems, and water
              resources.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.title}
                className="bg-slate-950 border border-slate-800 rounded-3xl p-8 hover:border-sky-500/40 transition shadow-xl"
              >
                <div className="h-44 rounded-2xl bg-gradient-to-br from-sky-500/20 via-slate-800 to-emerald-500/10 mb-6 flex items-center justify-center text-slate-500">
                  GIS Project Preview
                </div>

                <h3 className="text-2xl font-semibold mb-4">
                  {project.title}
                </h3>

                <p className="text-slate-400 leading-relaxed mb-6">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-slate-800 text-sky-300 text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="max-w-6xl mx-auto px-6 py-20">
        <div className="mb-12">
          <h2 className="text-4xl font-bold mb-4">Technical Skills</h2>
          <p className="text-slate-400">
            Geospatial technologies, remote sensing tools, and
            environmental GIS workflows.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 text-center hover:border-sky-500/40 transition"
            >
              <span className="text-slate-200 font-medium">{skill}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Publication */}
      <section className="bg-gradient-to-r from-sky-900/20 to-emerald-900/20 border-y border-slate-800">
        <div className="max-w-6xl mx-auto px-6 py-20">
          <div className="max-w-3xl">
            <p className="text-sky-400 uppercase tracking-[0.3em] text-sm mb-4">
              Publication
            </p>

            <h2 className="text-4xl font-bold mb-6">
              Peer-Reviewed Research
            </h2>

            <div className="bg-slate-950 border border-slate-800 rounded-3xl p-8 shadow-xl">
              <h3 className="text-2xl font-semibold mb-4">
                Vegetation Stress Study in Chon-Alai Area Using NDVI
              </h3>

              <p className="text-slate-400 leading-relaxed mb-6">
                Co-authored peer-reviewed publication focused on NDVI
                dynamics, vegetation stress, and land-cover analysis in
                mountainous regions of Kyrgyzstan using Landsat imagery
                and GIS techniques.
              </p>

              <div className="text-slate-300">
                TEST Engineering & Management, Vol. 81 (2019)
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="max-w-6xl mx-auto px-6 py-20">
        <div className="bg-slate-900 border border-slate-800 rounded-[2rem] p-10 shadow-2xl">
          <h2 className="text-4xl font-bold mb-6">Let’s Work Together</h2>

          <p className="text-slate-400 max-w-2xl leading-relaxed mb-8">
            I am interested in research collaborations, GIS projects,
            hydrology and environmental applications, and graduate
            research opportunities in GIS and remote sensing.
          </p>

          <div className="grid md:grid-cols-2 gap-6 text-slate-300">
            <div>
              <p className="text-slate-500 mb-2">Email</p>
              <p className="text-lg">redondobeks@gmail.com</p>
            </div>

            <div>
              <p className="text-slate-500 mb-2">Location</p>
              <p className="text-lg">Bishkek, Kyrgyzstan</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-800 py-8 text-center text-slate-500 text-sm">
        © 2026 Beksultan Sharipov — GIS & Remote Sensing Portfolio
      </footer>
    </div>
  );
}

