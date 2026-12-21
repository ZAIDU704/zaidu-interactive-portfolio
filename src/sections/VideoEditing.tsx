import { categoryById } from '../data/categories'
import CategoryShell, { Steps } from '../components/CategoryShell'
import VideoPlayer from '../components/VideoPlayer'
import { VideoFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'

const cat = categoryById('video-editing')

const tracks: { name: string; clips: [number, number, string][] }[] = [
  { name: 'V2', clips: [[8, 12, '#6366f1'], [14, 40, '#6366f1'], [10, 74, '#6366f1']] },
  { name: 'V1', clips: [[22, 0, '#2f7bff'], [18, 24, '#2f7bff'], [26, 44, '#2f7bff'], [24, 72, '#2f7bff']] },
  { name: 'A1', clips: [[46, 2, '#22d3ee'], [40, 52, '#22d3ee']] },
  { name: 'FX', clips: [[12, 20, '#8b5cf6'], [9, 60, '#8b5cf6']] },
]

/** Decorative timeline with a looping playhead — an editor's view of a cut. */
function Timeline() {
  return (
    <div>
      <p className="label mb-4">Editing timeline — illustration</p>
      <div className="glass relative overflow-hidden rounded-xl p-4">
        <div className="space-y-2" aria-hidden="true">
          {tracks.map((t) => (
            <div key={t.name} className="flex items-center gap-3">
              <span className="w-7 font-mono text-[0.62rem] text-white/40">{t.name}</span>
              <div className="relative h-7 flex-1 rounded bg-white/[0.04]">
                {t.clips.map(([w, l, c], i) => (
                  <span key={i} className="absolute top-0.5 h-6 origin-left rounded" style={{ width: `${w}%`, left: `${l}%`, background: `${c}cc`, animation: `clip-in .9s ${i * 0.12}s both` }} />
                ))}
              </div>
            </div>
          ))}
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute bottom-3 left-[3.2rem] right-4 top-3">
          <span className="absolute top-0 h-full w-px bg-white shadow-[0_0_12px_2px_rgba(255,255,255,0.7)]" style={{ animation: 'playhead 9s linear infinite' }} />
        </div>
      </div>
    </div>
  )
}

export default function VideoEditing() {
  return (
    <CategoryShell cat={cat} fx={<VideoFx />}>
      <div className="grid items-start gap-12 lg:grid-cols-[1.35fr_0.65fr] lg:gap-14">
        <div className="space-y-10">
          <div>
            <Reveal className="label-accent mb-4">Showcase video</Reveal>
            {cat.video && <VideoPlayer video={cat.video} variant="monitor" />}
          </div>
          <Timeline />
        </div>
        <Steps
          caption="From footage to finished reel"
          steps={[
            { t: 'Ingest', d: 'Organise clips, audio and references.' },
            { t: 'Cut', d: 'Shape pace and story; trim to what matters.' },
            { t: 'Sound', d: 'Music, voice and effects that support the visuals.' },
            { t: 'Grade', d: 'Consistent colour and clean text overlays.' },
            { t: 'Export', d: 'Correct ratio and format for each platform.' },
          ]}
        />
      </div>
    </CategoryShell>
  )
}
