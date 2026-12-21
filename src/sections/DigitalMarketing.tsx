import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { categoryById } from '../data/categories'
import CategoryShell, { Steps } from '../components/CategoryShell'
import VideoPlayer from '../components/VideoPlayer'
import { DMFx } from '../fx/Atmospheres'
import { Reveal } from '../components/Reveal'
import { useReducedMotion } from '../hooks/useEnv'

const cat = categoryById('digital-marketing')

/** The video frame starts angled in 3D and settles flat as it scrolls into the centre of the screen. */
function SettleIn({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'center 60%'] })
  const rotateY = useTransform(scrollYProgress, [0, 1], [16, 0])
  const rotateX = useTransform(scrollYProgress, [0, 1], [8, 0])
  const scale = useTransform(scrollYProgress, [0, 1], [0.9, 1])
  return (
    <div ref={ref} className="[perspective:1400px]">
      <motion.div style={reduced ? undefined : { rotateY, rotateX, scale }}>{children}</motion.div>
    </div>
  )
}

export default function DigitalMarketing() {
  return (
    <CategoryShell cat={cat} fx={<DMFx />}>
      <div className="grid items-center gap-12 lg:grid-cols-[1.3fr_0.7fr] lg:gap-16">
        <div>
          <Reveal className="label-accent mb-4">Showcase video</Reveal>
          <SettleIn>{cat.video && <VideoPlayer video={cat.video} variant="cinema" />}</SettleIn>
        </div>
        <Steps
          caption="How a marketing funnel works — concept"
          steps={[
            { t: 'Awareness', d: 'People discover a brand through search, social posts or ads.' },
            { t: 'Interest', d: 'Useful content and a clear message keep their attention.' },
            { t: 'Leads', d: 'Interested people get in touch or leave their details.' },
            { t: 'Conversion', d: 'A lead becomes a customer; learnings feed the next campaign.' },
          ]}
        />
      </div>
    </CategoryShell>
  )
}
