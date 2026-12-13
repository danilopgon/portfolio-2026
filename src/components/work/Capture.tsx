import Image from 'next/image'
import type { ProjectCard } from '@/lib/projects'
import DitherImage from '@/components/ui/DitherImage'
import styles from './Capture.module.css'

type Props = Pick<ProjectCard, 'image' | 'width' | 'height'> & { detail?: boolean }

export default function Capture({ image, width, height, detail }: Props) {
  const sizes = detail ? '(max-width: 768px) 96vw, 78vw' : '(max-width: 767px) 90vw, 48vw'
  return (
    <div className={styles.plate} data-detail={detail} data-portrait={height > width}>
      <Image src={image} alt="" fill sizes={sizes} className={styles.wash} />
      <div className={styles.screen}>
        <Image
          src={image}
          alt=""
          width={width}
          height={height}
          sizes={sizes}
          className="w-full h-auto"
        />
        {!detail && <DitherImage src={image} hostSelector=".project-card" radius={120} />}
      </div>
    </div>
  )
}
