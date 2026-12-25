/** A paper folder: the picture inside lifts and gains its colour on hover. */
type Props = { slug: string; label: string; line: string; image: string; focus: string; tabIndex?: number }

export function Folder({ slug, label, line, image, focus, tabIndex }: Props) {
  return (
    <a href={`#project-${slug}`} tabIndex={tabIndex} draggable={false} className="group relative block aspect-[1/1.12]">
      <span aria-hidden="true" className="folder-back textured absolute inset-x-0 bottom-0 top-[7%]" />
      <span
        aria-hidden="true"
        className="absolute inset-x-[6%] bottom-[20%] top-[13%] transition-transform duration-700 ease-out-soft group-hover:-translate-y-[7%] group-focus-visible:-translate-y-[7%]"
      >
        <img
          src={image}
          alt=""
          draggable={false}
          style={{ objectPosition: focus }}
          className="size-full object-cover saturate-50 sepia-[0.2] transition-[filter] duration-700 group-hover:filter-none group-focus-visible:filter-none"
        />
      </span>
      <span className="textured absolute inset-x-0 bottom-0 flex h-[43%] flex-col rounded-[4px] bg-sheet p-4 shadow-[0_-3px_12px_#3a28141f,0_12px_22px_-18px_#3a281480]">
        <span className="type-label text-accent">{label}</span>
        <span className="mt-1.5 font-serif text-[1.3rem] leading-[1.1] tracking-[-0.015em] lg:text-[1.5rem]">{line}</span>
      </span>
    </a>
  )
}
