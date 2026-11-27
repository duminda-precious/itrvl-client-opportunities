import './Skeleton.css'

export type SkeletonProps = {
  /** Skeleton/Row holds the place of one opportunity row. Skeleton/Panel holds the place of the opened opportunity. */
  shape: 'row' | 'panel'
}

/** A loading block. It is hidden from screen readers: put the words "Loading ..." beside it in an element with role="status". */
export function Skeleton({ shape }: SkeletonProps) {
  return <span className={`ds-skeleton ds-skeleton--${shape}`} aria-hidden="true" />
}
