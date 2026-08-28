import { stack } from "@/lib/profile_data"

export function Stack() {
  return (
    <section id="stack" className="scroll-mt-20 border-t border-border py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="meta">Stack</p>
        <h2 className="mt-2 max-w-2xl font-display text-3xl font-semibold tracking-[-0.02em] sm:text-4xl">
          What I reach for, and where it lands
        </h2>

        <div className="mt-10 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {stack.map((group) => (
            <div key={group.group}>
              <h3 className="font-display text-base font-semibold tracking-tight">
                {group.group}
              </h3>
              <p className="meta mt-1">{group.note}</p>
              <ul className="mt-4 border-t border-border">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border py-2 text-sm text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
