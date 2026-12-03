import { useEffect, useState } from 'react';
import { ArrowRight, Calendar, Clock, X } from 'lucide-react';
import type { BlogPost, SiteContent } from '../data/content';

interface TeamAndBlogProps {
  team: SiteContent['team'];
  blog: SiteContent['blog'];
}

export function TeamAndBlog({ team, blog }: TeamAndBlogProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActivePost(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <>
      {/* SECTION 5: Team (#062122) */}
      <section id="team" className="border-b border-hairline bg-[#062122] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {team.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">{team.title}</h2>
            <p className="mt-4 text-base text-[#F4E0D9]/80">{team.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
            {team.members.map((member) => (
              <article
                key={member.id}
                className="flex flex-col justify-between rounded-2xl border border-hairline bg-[#1a5354]/20 p-6 transition-all duration-300 hover:border-[#9EFF34]/65 hover:bg-[#1a5354]/35 sm:p-7"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-[#9EFF34]/50 bg-[#062122] font-[var(--font-display)] text-lg font-bold text-[#9EFF34]">
                        {member.initials}
                      </div>
                      <div>
                        <h3 className="text-xl text-[#F4E0D9] sm:text-2xl">{member.name}</h3>
                        <p className="mt-0.5 text-xs font-semibold tracking-wide text-[#B6FF67]">
                          {member.role}
                        </p>
                      </div>
                    </div>

                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${member.name} LinkedIn`}
                        className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-hairline bg-[#062122]/70 text-[#F4E0D9] transition-colors hover:border-[#9EFF34] hover:text-[#9EFF34]"
                      >
                        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
                          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
                        </svg>
                      </a>
                    )}
                  </div>

                  <p className="mt-5 text-sm leading-relaxed text-[#F4E0D9]/85 sm:text-base">
                    {member.bio}
                  </p>
                </div>

                <div className="mt-6 space-y-3 border-t border-hairline pt-4">
                  <div className="flex flex-wrap gap-1.5">
                    {member.specialties.map((spec) => (
                      <span
                        key={spec}
                        className="rounded-full border border-[#9EFF34]/35 bg-[#062122]/80 px-2.5 py-0.5 text-xs text-[#B6FF67]"
                      >
                        {spec}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {member.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded bg-[#1a5354]/55 px-2 py-0.5 text-[11px] text-[#F4E0D9]/85"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: Blog (#1a5354) */}
      <section id="blog" className="border-b border-hairline bg-[#1a5354] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-xs font-semibold tracking-[0.18em] text-[#9EFF34]">
              {blog.eyebrow}
            </span>
            <h2 className="mt-3 text-3xl text-[#F4E0D9] sm:text-4xl lg:text-5xl">{blog.title}</h2>
            <p className="mt-4 text-base text-[#F4E0D9]/85">{blog.subtitle}</p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2">
            {blog.posts.map((post) => (
              <article
                key={post.id}
                onClick={() => setActivePost(post)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-[#F4E0D9]/45 bg-[#062122]/70 transition-all duration-300 hover:-translate-y-1 hover:border-[#9EFF34]"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-hairline">
                  <img
                    src={post.image}
                    alt={post.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-[#9EFF34] px-3 py-1 text-xs font-semibold text-[#062122]">
                    {post.tag}
                  </span>
                </div>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <div className="flex items-center gap-4 text-xs text-[#F4E0D9]/65">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-[#9EFF34]" />
                        {post.date}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-[#9EFF34]" />
                        {post.readTime}
                      </span>
                    </div>

                    <h3 className="mt-3 text-2xl text-[#F4E0D9] transition-colors group-hover:text-[#9EFF34]">
                      {post.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#F4E0D9]/80 sm:text-base">
                      {post.excerpt}
                    </p>
                  </div>

                  <div className="mt-6">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#9EFF34]">
                      {blog.readArticle}
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Article Reader Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#041617]/85 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-labelledby="blog-modal-title"
          onClick={() => setActivePost(null)}
        >
          <article
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-hairline-strong bg-[#062122] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/8] w-full overflow-hidden border-b border-hairline">
              <img
                src={activePost.image}
                alt={activePost.title}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#062122] via-[#062122]/25 to-transparent" />
              <button
                type="button"
                onClick={() => setActivePost(null)}
                className="absolute top-4 right-4 inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-hairline bg-[#062122]/85 text-[#F4E0D9] hover:border-[#9EFF34] hover:text-[#9EFF34]"
                aria-label={blog.closeArticle}
              >
                <X className="h-5 w-5" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="rounded-full bg-[#9EFF34] px-3 py-1 text-xs font-semibold text-[#062122]">
                  {activePost.tag}
                </span>
                <h3 id="blog-modal-title" className="mt-2.5 text-2xl text-[#F4E0D9] sm:text-3xl">
                  {activePost.title}
                </h3>
              </div>
            </div>

            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex items-center gap-4 text-xs text-[#F4E0D9]/65">
                <span>{activePost.date}</span>
                <span>·</span>
                <span>{activePost.readTime}</span>
              </div>

              {activePost.paragraphs.map((p, idx) => (
                <p key={idx} className="text-base leading-relaxed text-[#F4E0D9]/90">
                  {p}
                </p>
              ))}

              <div className="flex justify-end pt-4">
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="cursor-pointer rounded-full bg-[#9EFF34] px-6 py-2.5 text-sm font-semibold text-[#062122] transition-colors hover:bg-[#F4E0D9]"
                >
                  {blog.closeArticle}
                </button>
              </div>
            </div>
          </article>
        </div>
      )}
    </>
  );
}
