import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Cpu, Database, Layers, Terminal } from 'lucide-react'
import { resumeData } from '../../data/resumeData'
import { useMotionPreferences } from '../../hooks/useMotionPreferences'

gsap.registerPlugin(ScrollTrigger)

const LAYER_ICONS = {
  ui: Layers,
  app: Terminal,
  data: Cpu,
  db: Database,
}

const CODE_PREVIEWS = {
  ui: `// Enterprise UI Workflow (JavaScript + jQuery + Bootstrap)
$('#moduleFilter').on('change', function () {
  const payload = { moduleId: $(this).val() };
  $.ajax({ url: '/Enterprise/LoadView', data: payload })
    .done(renderOperationalGrid);
});`,
  app: `// ASP.NET MVC Controller Architecture (C# / VB.NET)
public class WorkflowController : Controller
{
    public ActionResult ProcessBatch(BatchRequest req)
    {
        if (!ModelState.IsValid) return View(req);
        var result = _workflowService.Execute(req);
        return Json(new { status = result.State });
    }
}`,
  data: `' Transactional Data Access (VB.NET + ADO.NET / EF)
Using conn As New SqlConnection(connectionString)
    Using cmd As New SqlCommand("usp_SyncModuleRecords", conn)
        cmd.CommandType = CommandType.StoredProcedure
        conn.Open()
        cmd.ExecuteNonQuery()
    End Using
End Using`,
  db: `-- Microsoft SQL Server Query Optimization
SELECT m.ModuleCode, m.BatchDate, COUNT(r.RecordId) AS TotalEntries
FROM dbo.ProductionBatches m WITH (NOLOCK)
INNER JOIN dbo.BatchRecords r ON r.BatchId = m.BatchId
WHERE m.IsActive = 1
GROUP BY m.ModuleCode, m.BatchDate;`,
}

export function OriginStory() {
  const sectionRef = useRef(null)
  const [activeLayer, setActiveLayer] = useState('app')
  const { reducedMotion } = useMotionPreferences()

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.from('.origin-reveal', {
        y: 32,
        opacity: 0,
        duration: 0.85,
        stagger: 0.14,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 74%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [reducedMotion])

  return (
    <section
      id="origin"
      data-chapter="origin"
      ref={sectionRef}
      className="relative py-28 sm:py-36 px-4 sm:px-8 overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 -left-32 h-[420px] w-[420px] bg-[#ff2432]/10 blur-[130px]"
      />

      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="origin-reveal mb-14 max-w-4xl border-b border-white/12 pb-6">
          <p className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#ff4d57]">
            Chapter 02 // The Origin
          </p>
          <h2 className="mt-2 font-display text-5xl sm:text-7xl lg:text-8xl leading-[0.94] text-metallic">
            BUILT FOR SCALE. ENGINEERED FOR CLARITY.
          </h2>
          <p className="mt-3 font-mono-tech text-xs uppercase tracking-[0.2em] text-[#8d95a3]">
            {resumeData.origin.lead}
          </p>
        </div>

        {/* Two-column narrative + sharp architectural blueprint */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Narrative */}
          <div className="lg:col-span-6 space-y-6">
            {resumeData.origin.paragraphs.map((text, idx) => (
              <div
                key={idx}
                className="origin-reveal relative pl-6 border-l border-[#ff2432]/45"
              >
                <span className="absolute -left-[4px] top-2 h-2 w-2 bg-[#ff2432] shadow-[0_0_10px_#ff2432]" />
                <p className="text-lg sm:text-xl leading-relaxed text-[#e5e7eb] font-light">
                  {text}
                </p>
              </div>
            ))}

            <div className="origin-reveal pt-4 flex flex-wrap gap-2">
              {[
                'Enterprise Web Applications',
                'Backend Architecture',
                'SQL Server Optimization',
                'Clean Maintainable Code',
                'Debugging & Stability',
              ].map((pillar) => (
                <span
                  key={pillar}
                  className="bg-white/[0.03] px-3 py-1.5 text-[11px] font-mono-tech uppercase tracking-[0.12em] text-[#c4cad4] border border-white/12"
                >
                  {pillar}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Code & Database Architecture Visual */}
          <div className="origin-reveal lg:col-span-6">
            <div className="cinematic-glass cinematic-border-glow p-5 sm:p-7">
              <div className="flex items-center justify-between border-b border-white/12 pb-4 mb-5">
                <div>
                  <p className="font-mono-tech text-[10px] uppercase tracking-[0.26em] text-[#ff4d57]">
                    Interactive System Blueprint
                  </p>
                  <h3 className="font-display text-2xl sm:text-3xl text-white mt-0.5">
                    ENTERPRISE STACK & DATABASE FLOW
                  </h3>
                </div>
                <span className="bg-[#ff2432]/15 px-3 py-1 text-[10px] font-mono-tech uppercase tracking-[0.18em] text-[#ff8b8b] border border-[#ff2432]/40">
                  4-Tier Core
                </span>
              </div>

              <div className="space-y-2.5">
                {resumeData.origin.architectureNodes.map((node, index) => {
                  const Icon = LAYER_ICONS[node.id] || Layers
                  const isActive = activeLayer === node.id
                  return (
                    <button
                      key={node.id}
                      type="button"
                      onClick={() => setActiveLayer(node.id)}
                      className={`w-full text-left p-4 border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#ff2432]/14 border-[#ff2432] shadow-[0_0_24px_rgba(255,36,50,0.16)]'
                          : 'bg-white/[0.02] border-white/10 hover:bg-white/[0.05] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className={`mt-0.5 p-2 border ${
                            isActive
                              ? 'bg-[#ff2432]/20 border-[#ff2432]/60 text-[#ff6b74]'
                              : 'bg-white/5 border-white/10 text-[#9ca3af]'
                          }`}
                        >
                          <Icon className="h-4 w-4" />
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-white">
                            0{index + 1}. {node.layer}
                          </p>
                          <p className="mt-0.5 font-mono-tech text-[11px] text-[#ff8b8b]">
                            {node.tech}
                          </p>
                          <p className="mt-1 text-xs text-[#9ca3af]">{node.role}</p>
                        </div>
                      </div>
                    </button>
                  )
                })}
              </div>

              {/* Live Code / SQL Preview */}
              <div className="mt-5 bg-[#040406] border border-white/12 overflow-hidden">
                <div className="flex items-center justify-between px-4 py-2.5 bg-white/[0.03] border-b border-white/10">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2 w-2 bg-zinc-600" />
                    <span className="h-2 w-2 bg-zinc-500" />
                    <span className="h-2 w-2 bg-[#ff2432]" />
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8d95a3]">
                    Pattern // {activeLayer.toUpperCase()}
                  </span>
                </div>
                <pre className="p-4 text-[11px] sm:text-xs font-mono-tech text-[#f3d4d6] overflow-x-auto leading-relaxed">
                  <code>{CODE_PREVIEWS[activeLayer]}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
