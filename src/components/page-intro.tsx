type PageIntroProps = {
  eyebrow: string
  title: string
  description: string
}

export function PageIntro({ eyebrow, title, description }: PageIntroProps) {
  return (
    <div className="mb-8">
      <p className="text-xs font-semibold uppercase tracking-[0.3em] text-[#6d7c76]">
        {eyebrow}
      </p>
      <h2 className="mt-3 font-serif text-4xl font-semibold text-[#16322d]">
        {title}
      </h2>
      <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">
        {description}
      </p>
    </div>
  )
}
