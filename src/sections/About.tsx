import { strengths } from '../data/about'
import { levelInfo, type Level } from '../data/types'
import { profile } from '../data/profile'
import { imgUrl } from '../lib/assets'
import { Reveal, SplitText } from '../components/Reveal'
import { LevelDot } from '../components/CategoryShell'
import Icon from '../components/Icon'

const groups: Level[] = ['practical', 'demonstrated', 'foundational']

export default function About() {
  return (
    <section id="about" className="chapter" aria-labelledby="about-title">
      <div aria-hidden="true" className="dots pointer-events-none absolute inset-0 -z-10 opacity-40" />
      <div className="wrap">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <Reveal className="lg:sticky lg:top-28 lg:self-start">
            <div className="glass relative mx-auto max-w-sm overflow-hidden rounded-3xl pt-8">
              <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(circle_at_50%_30%,rgb(var(--accent)/0.35),transparent_65%)]" />
              <img src={imgUrl(profile.portrait.stem, 600)} width={600} height={750} alt={profile.portrait.alt} loading="lazy" decoding="async"
                className="relative mx-auto w-[84%]" style={{ WebkitMaskImage: 'linear-gradient(to bottom,#000 82%,transparent)', maskImage: 'linear-gradient(to bottom,#000 82%,transparent)' }} />
              <div className="relative -mt-14 bg-gradient-to-t from-ink via-ink/90 to-transparent p-6 pt-16">
                <p className="font-display text-2xl font-semibold text-white">{profile.name}</p>
                <p className="mt-1 text-sm text-white/60">{profile.headline}</p>
                <p className="label mt-4 flex items-center gap-2"><Icon name="pin" className="h-4 w-4 text-accent" />{profile.location}</p>
              </div>
            </div>
          </Reveal>

          <div>
            <p className="label-accent mb-5">About</p>
            <SplitText as="h2" text="Creative by habit, technical by training." className="h-display text-[clamp(2.2rem,5vw,4.4rem)]" />
            <span id="about-title" className="sr-only">About Bilal Ahmad Dar</span>
            <Reveal as="p" className="mt-7 max-w-2xl text-[1.08rem] leading-relaxed text-white/70" delay={0.1}>
              I work across marketing, design, video and technology — making things look good, work well and reach people. I started in practical computer work and grew into creative and technical fields, and I keep learning.
            </Reveal>

            <Reveal className="mt-10">
              <div className="surface flex items-start gap-4 p-5">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-accent/15 text-accent"><Icon name="cap" /></span>
                <div>
                  <p className="label">Education</p>
                  <p className="mt-1 font-display text-xl font-medium text-white">{profile.education.degree}</p>
                  <p className="text-white/60">{profile.education.school}</p>
                </div>
              </div>
            </Reveal>

            <div className="mt-12">
              <Reveal className="label mb-2">Background — what is established, and how</Reveal>
              <Reveal as="p" className="mb-6 max-w-xl text-sm leading-relaxed text-white/45">Each skill is tagged honestly: hands-on experience, work shown on this site, or foundational knowledge I am still building.</Reveal>
              <div className="space-y-7">
                {groups.map((lvl) => (
                  <div key={lvl} className="grid gap-4 border-t border-white/10 pt-5 sm:grid-cols-[11rem_1fr]">
                    <Reveal className="flex items-start gap-2.5"><span className="mt-1.5"><LevelDot level={lvl} /></span><div><p className="font-display font-medium text-white">{levelInfo[lvl].label}</p><p className="text-xs text-white/40">{levelInfo[lvl].hint}</p></div></Reveal>
                    <ul className="grid gap-x-8 gap-y-3 sm:grid-cols-2">
                      {strengths.filter((s) => s.level === lvl).map((s, i) => (
                        <Reveal as="li" key={s.title} delay={i * 0.05} y={16}>
                          <p className="text-[0.95rem] text-white/90">{s.title}</p>
                          <p className="text-xs leading-relaxed text-white/45">{s.note}</p>
                        </Reveal>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
