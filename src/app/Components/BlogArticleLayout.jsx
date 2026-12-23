// src/app/Components/BlogArticleLayout.jsx
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { SITE } from "../lib/site";
import { ARTICLES } from "../lib/blog";
import Logo from "./Logo";
import BlogNewsletterSignup from "./BlogNewsletterSignup";

const MONTH_INDEX = {
  January: "01", February: "02", March: "03", April: "04",
  May: "05", June: "06", July: "07", August: "08",
  September: "09", October: "10", November: "11", December: "12",
};

function toIsoDate(dateStr) {
  const [month, year] = dateStr.split(" ");
  return `${year}-${MONTH_INDEX[month] || "01"}-01`;
}

export default function BlogArticleLayout({
  category, title, date, readTime, intro, sections, conclusion,
}) {
  const article = ARTICLES.find((a) => a.title === title);
  const slug = article ? article.slug : title.toLowerCase().replace(/\s+/g, "-");
  const articleUrl = `${SITE.url}blog/${slug}`;
  const imageUrl = article ? `${SITE.url}${article.image}` : `${SITE.url}/og-image.png`;

  // Related posts: same category, exclude self, take 3
  const related = ARTICLES.filter((a) => a.category === category && a.slug !== slug).slice(0, 3);
  // Recent for sidebar (take 5)
  const recent = ARTICLES.filter((a) => a.slug !== slug).slice(0, 5);

  const [activeId, setActiveId] = useState("");
  const [copied, setCopied] = useState(false);
  const [commentsList, setCommentsList] = useState([]);
  const [commentTrigger, setCommentTrigger] = useState(0);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem(`blog_comments_${slug}`) || "[]");
      setCommentsList(stored);
    } catch (e) {
      setCommentsList([]);
    }
  }, [slug, commentTrigger]);

  const handleCopyLink = () => {
    navigator.clipboard.writeText(articleUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleTocClick = (e, id) => {
    e.preventDefault();
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const headingElements = sections.map((_, i) => document.getElementById(`article-section-${i + 1}`)).filter(Boolean);
      if (conclusion) {
        headingElements.push(document.getElementById("article-conclusion"));
      }

      const scrollPosition = window.scrollY + 180;
      for (let i = headingElements.length - 1; i >= 0; i--) {
        const el = headingElements[i];
        if (el && el.offsetTop <= scrollPosition) {
          setActiveId(el.id);
          break;
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, [sections, conclusion]);

  const articleJsonLd = {
    "@context": "https://schema.org", "@type": "Article",
    headline: title, image: imageUrl, articleSection: category,
    inLanguage: "en-US", datePublished: toIsoDate(date), dateModified: toIsoDate(date),
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
    publisher: { "@type": "Organization", name: `${SITE.name} Developer Portfolio`, url: SITE.url,
      logo: { "@type": "ImageObject", url: `${SITE.url}/logo.webp` } },
    mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org", "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}blog` },
      { "@type": "ListItem", position: 3, name: title, item: articleUrl },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }} />

      {/* Hero header */}
      <section className="relative pt-32 sm:pt-40 pb-10 bg-brandBg overflow-hidden">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a04_1px,transparent_1px),linear-gradient(to_bottom,#0f172a04_1px,transparent_1px)] bg-size-[3rem_3rem] mask-[radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none -z-10" aria-hidden="true" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-56 bg-brandPrimary/10 blur-[100px] pointer-events-none -z-10" aria-hidden="true" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-[10px] font-mono tracking-widest uppercase text-brandMuted mb-5">
            <Link href="/" className="hover:text-brandPrimary transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-brandPrimary transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-brandPrimary">{category}</span>
          </nav>

          <h1 className="text-2xl sm:text-4xl font-bold text-brandInk leading-tight tracking-tight max-w-4xl">
            {title}
          </h1>

          <div className="flex items-center gap-3 mt-4 text-[10px] font-mono text-brandMuted/70 uppercase tracking-wider">
            <span>By {SITE.name}</span>
            <span>•</span>
            <span>{date}</span>
            <span>•</span>
            <span>{readTime}</span>
          </div>
        </div>
      </section>

      {/* Content + Sidebar */}
      <main className="relative bg-brandBg dark:bg-brandBg pb-16 sm:pb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10">

          <div className="flex flex-col lg:flex-row gap-12 items-start">

            {/* ── ARTICLE CONTENT ── */}
            <article className="flex-1 min-w-0">
              {/* Intro */}
              <p className="text-base sm:text-lg text-brandInk dark:text-brandInk leading-relaxed font-medium border-l-4 border-brandPrimary pl-4 mb-8">
                {intro}
              </p>

              {/* Featured Article Banner Image */}
              {article && article.image && (
                <div className="my-8 relative w-full aspect-video rounded-3xl overflow-hidden border border-brandLine bg-brandSoft shadow-md">
                  <Image
                    src={article.image}
                    alt={title}
                    fill
                    className="object-cover"
                    priority
                    sizes="(max-width: 768px) 100vw, 800px"
                  />
                </div>
              )}

              {/* Share This Article Bar */}
              <div className="flex flex-wrap items-center justify-between gap-3 my-8 p-4 rounded-2xl bg-brandSoft/40 border border-brandLine/80 shadow-xs">
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-brandInk flex items-center gap-2">
                  <svg className="w-4 h-4 text-brandPrimary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.684 13.342C8.886 12.938 9 12.482 9 12c0-.482-.114-.938-.316-1.342m0 2.684a3 3 0 110-2.684m0 2.684l6.632 3.316m-6.632-6l6.632-3.316m0 0a3 3 0 105.367-2.684 3 3 0 00-5.367 2.684zm0 9.316a3 3 0 105.368 2.684 3 3 0 00-5.368-2.684z" />
                  </svg>
                  Share this article:
                </span>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={handleCopyLink}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine text-xs font-semibold text-brandInk hover:border-brandPrimary transition-all shadow-xs cursor-pointer"
                  >
                    {copied ? (
                      <>
                        <svg className="w-3.5 h-3.5 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" /></svg>
                        <span className="text-green-500 font-bold">Copied!</span>
                      </>
                    ) : (
                      <>
                        <svg className="w-3.5 h-3.5 text-brandMuted" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                        <span>Copy Link</span>
                      </>
                    )}
                  </button>
                  
                  <a
                    href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine text-xs font-semibold text-brandInk hover:border-brandPrimary transition-all shadow-xs cursor-pointer"
                  >
                    <span>Twitter / X</span>
                  </a>

                  <a
                    href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine text-xs font-semibold text-brandInk hover:border-brandPrimary transition-all shadow-xs cursor-pointer"
                  >
                    <span>Facebook</span>
                  </a>

                  <a
                    href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(articleUrl)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine text-xs font-semibold text-brandInk hover:border-brandPrimary transition-all shadow-xs cursor-pointer"
                  >
                    <span>LinkedIn</span>
                  </a>

                  <a
                    href={`https://api.whatsapp.com/send?text=${encodeURIComponent(`${title} - ${articleUrl}`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine text-xs font-semibold text-brandInk hover:border-brandPrimary transition-all shadow-xs cursor-pointer"
                  >
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {/* 4-Column Quick Summary / Specification Table */}
              <div className="my-8 rounded-2xl border border-brandLine/80 bg-white dark:bg-brandCard overflow-hidden shadow-xs">
                <div className="px-5 py-3.5 border-b border-brandLine bg-brandSoft/50 flex items-center justify-between">
                  <span className="text-xs font-mono font-bold uppercase tracking-wider text-brandPrimary flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-brandPrimary animate-pulse" />
                    Topic Specification &amp; Engineering Matrix
                  </span>
                  <span className="text-[10px] font-mono text-brandMuted uppercase tracking-widest hidden sm:inline-block">
                    4-Column Summary
                  </span>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs">
                    <thead>
                      <tr className="border-b border-brandLine bg-brandSoft/20 text-brandInk font-mono text-[11px] uppercase tracking-wider">
                        <th className="py-3 px-4 font-bold">1. Technical Domain</th>
                        <th className="py-3 px-4 font-bold">2. Industry Standard</th>
                        <th className="py-3 px-4 font-bold">3. Performance / Impact</th>
                        <th className="py-3 px-4 font-bold">4. Recommended Stack</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-brandLine/60 text-brandMuted">
                      <tr className="hover:bg-brandSoft/30 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-brandInk">Architecture &amp; Design</td>
                        <td className="py-3.5 px-4">Component-Driven &amp; Modular</td>
                        <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-medium">+40% Code Reusability</td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-brandPrimary">React / Next.js</td>
                      </tr>
                      <tr className="hover:bg-brandSoft/30 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-brandInk">Speed &amp; Core Vitals</td>
                        <td className="py-3.5 px-4">Sub-1.5s LCP &amp; 0 CLS</td>
                        <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-medium">95+ Lighthouse Score</td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-brandPrimary">SSR / Edge Cache</td>
                      </tr>
                      <tr className="hover:bg-brandSoft/30 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-brandInk">Search &amp; Indexability</td>
                        <td className="py-3.5 px-4">Semantic HTML &amp; Schema</td>
                        <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-medium">Faster Google Indexing</td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-brandPrimary">JSON-LD / Metadata</td>
                      </tr>
                      <tr className="hover:bg-brandSoft/30 transition-colors">
                        <td className="py-3.5 px-4 font-semibold text-brandInk">Security &amp; Delivery</td>
                        <td className="py-3.5 px-4">HTTPS, Sanitization &amp; CDN</td>
                        <td className="py-3.5 px-4 text-emerald-600 dark:text-emerald-400 font-medium">Zero-Downtime Reliability</td>
                        <td className="py-3.5 px-4 font-mono text-[11px] text-brandPrimary">Vercel / Cloudflare</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="space-y-10">
                {sections.map((section, index) => (
                  <section key={section.heading} id={`article-section-${index + 1}`} className="scroll-mt-28">
                    <h2 className="text-lg sm:text-2xl font-bold text-brandInk dark:text-brandInk tracking-wide mb-4">
                      {section.heading}
                    </h2>
                    <div className="space-y-4">
                      {section.body.map((paragraph, idx) => (
                        <p key={idx} className="text-sm sm:text-[15px] text-brandMuted dark:text-brandMuted leading-relaxed font-light">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                ))}

                {conclusion && (
                  <section id="article-conclusion" className="scroll-mt-28">
                    <h2 className="text-lg sm:text-2xl font-bold text-brandInk dark:text-brandInk tracking-wide mb-4">Conclusion</h2>
                    <div className="space-y-4">
                      {conclusion.map((paragraph, idx) => (
                        <p key={idx} className="text-sm sm:text-[15px] text-brandMuted dark:text-brandMuted leading-relaxed font-light">
                          {paragraph}
                        </p>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              {/* In-article CTA */}
              <div className="mt-12 rounded-2xl bg-brandPrimary/5 border border-brandPrimary/20 p-6 sm:p-8 text-center">
                <h3 className="text-lg sm:text-xl font-bold text-brandInk uppercase tracking-tight mb-2">
                  Want help with <span className="text-brandPrimary">your project?</span>
                </h3>
                <p className="text-brandMuted text-sm font-light leading-relaxed max-w-xl mx-auto mb-4">
                  I build fast, modern and SEO-ready websites. Let&apos;s talk about what you need — I usually respond within a few hours.
                </p>
                <p className="text-xs text-brandInk font-medium mb-5">
                  Have any doubts or questions about this article? Reach out directly via email at <a href={`mailto:${SITE.email}`} className="text-brandPrimary font-bold underline hover:text-brandSecondary transition-colors">{SITE.email}</a> and I will be happy to help!
                </p>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center px-8 py-3 bg-brandPrimary text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-lg shadow-brandPrimary/20 hover:bg-brandSecondary hover:scale-[1.02] active:scale-[0.98] transition-all duration-300"
                >
                  Get in Touch →
                </Link>
              </div>

              {/* Author card */}
              <div className="mt-12 rounded-2xl bg-brandBg border border-brandLine p-6 sm:p-8 flex flex-col sm:flex-row items-start gap-5">
                <div className="w-14 h-14 rounded-full bg-brandPrimary/10 border border-brandPrimary/20 flex items-center justify-center shrink-0 p-2">
                  <Logo size={32} />
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold text-brandInk">Malik Kashan</p>
                  <p className="text-[10px] font-mono text-brandMuted/70 tracking-wider uppercase mt-0.5 mb-3">
                    Frontend &amp; WordPress Developer · Lahore, Pakistan
                  </p>
                  <p className="text-xs text-brandMuted font-light leading-relaxed mb-4">
                    I build fast, SEO-ready websites for startups and businesses worldwide using Next.js, React and WordPress.
                  </p>
                  <Link
                    href="/#contact"
                    className="inline-flex items-center justify-center px-5 py-2.5 bg-brandPrimary text-white text-[11px] font-bold uppercase tracking-widest rounded-xl shadow-md shadow-brandPrimary/20 hover:bg-brandSecondary transition-all duration-200"
                  >
                    Hire Me for Your Project
                  </Link>
                </div>
              </div>

              {/* Reader Comments Section */}
              <div id="article-comments" className="mt-12 rounded-2xl bg-white dark:bg-slate-900 border border-brandLine/80 p-6 sm:p-8 shadow-xs">
                <h3 className="text-base sm:text-lg font-bold text-brandInk dark:text-white uppercase tracking-tight mb-2 flex items-center gap-2">
                  <svg className="w-5 h-5 text-brandPrimary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Discussion &amp; Comments
                </h3>
                <p className="text-xs text-brandMuted dark:text-slate-400 mb-6 font-light">
                  Have a question, feedback, or suggestion about this article? Drop a comment below! (Comments are saved locally on your device).
                </p>

                {/* Comment Form */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const nameInput = e.target.elements.commentName;
                    const textInput = e.target.elements.commentText;
                    if (!nameInput.value.trim() || !textInput.value.trim()) return;

                    const newComment = {
                      id: Date.now().toString(),
                      slug: slug,
                      name: nameInput.value.trim(),
                      text: textInput.value.trim(),
                      date: new Date().toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" }),
                    };

                    try {
                      const existing = JSON.parse(localStorage.getItem(`blog_comments_${slug}`) || "[]");
                      const updated = [newComment, ...existing];
                      localStorage.setItem(`blog_comments_${slug}`, JSON.stringify(updated));
                      window.dispatchEvent(new Event("storage"));
                    } catch (err) {}

                    nameInput.value = "";
                    textInput.value = "";
                    setCommentTrigger((prev) => prev + 1);
                  }}
                  className="space-y-4 mb-8"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-brandInk dark:text-slate-300 font-bold mb-1.5">
                        Your Name <span className="text-brandPrimary">*</span>
                      </label>
                      <input
                        type="text"
                        name="commentName"
                        required
                        placeholder="e.g. Ali Ahmed"
                        className="w-full px-4 py-2.5 rounded-xl border border-brandLine bg-brandBg dark:bg-slate-800 text-xs text-brandInk dark:text-white focus:outline-none focus:border-brandPrimary transition-colors"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-[11px] font-mono uppercase tracking-wider text-brandInk dark:text-slate-300 font-bold mb-1.5">
                      Your Comment / Question <span className="text-brandPrimary">*</span>
                    </label>
                    <textarea
                      name="commentText"
                      required
                      rows={3}
                      placeholder="Share your thoughts or ask a question about this topic..."
                      className="w-full px-4 py-2.5 rounded-xl border border-brandLine bg-brandBg dark:bg-slate-800 text-xs text-brandInk dark:text-white focus:outline-none focus:border-brandPrimary transition-colors resize-y"
                    />
                  </div>
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center px-6 py-2.5 bg-brandPrimary text-white text-xs font-bold uppercase tracking-widest rounded-xl shadow-md shadow-brandPrimary/20 hover:bg-brandSecondary transition-all cursor-pointer"
                  >
                    Post Comment →
                  </button>
                </form>

                {/* Comments List */}
                <div className="space-y-4 border-t border-brandLine/60 pt-6">
                  <h4 className="text-xs font-mono font-bold uppercase tracking-wider text-brandInk dark:text-slate-300 mb-4">
                    Recent Comments ({commentsList.length})
                  </h4>
                  {commentsList.length === 0 ? (
                    <p className="text-xs text-brandMuted dark:text-slate-400 italic py-3 bg-brandSoft/30 rounded-xl px-4 text-center">
                      No comments yet. Be the first to share your thoughts!
                    </p>
                  ) : (
                    commentsList.map((c) => (
                      <div key={c.id} className="p-4 rounded-2xl bg-brandBg dark:bg-slate-800 border border-brandLine/60">
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-xs font-bold text-brandInk dark:text-white flex items-center gap-2">
                            <span className="w-2 h-2 rounded-full bg-brandPrimary" />
                            {c.name}
                          </span>
                          <span className="text-[10px] font-mono text-brandMuted">{c.date}</span>
                        </div>
                        <p className="text-xs text-brandMuted dark:text-slate-300 font-light leading-relaxed pl-4">
                          {c.text}
                        </p>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* Related posts */}
              {related.length > 0 && (
                <div className="mt-12">
                  <h3 className="text-[11px] font-mono tracking-widest text-brandPrimary uppercase mb-5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary" />
                    Related Articles
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    {related.map((a) => (
                      <Link key={a.slug} href={`/blog/${a.slug}`}
                        className="group flex flex-col rounded-xl border border-brandLine bg-brandBg hover:border-brandPrimary/30 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden">
                        <div className="relative w-1-full aspect-video bg-brandSoft overflow-hidden">
                          <Image src={a.image} alt={a.title} fill sizes="240px" className="object-cover group-hover:scale-[1.03] transition-transform duration-400" />
                        </div>
                        <div className="p-3">
                          <p className="text-xs font-semibold text-brandInk group-hover:text-brandPrimary transition-colors line-clamp-2 leading-snug">{a.title}</p>
                          <p className="text-[10px] font-mono text-brandMuted/60 mt-1 uppercase">{a.readTime}</p>
                        </div>
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </article>

            {/* ── RIGHT SIDEBAR ── */}
            <aside className="lg:w-80 xl:w-96 shrink-0 space-y-6 lg:sticky lg:top-28 lg:self-start">
              <BlogNewsletterSignup />

              {/* Table of contents */}
              {sections.length > 0 && (
                <div className="rounded-2xl border border-brandLine/80 bg-white dark:bg-slate-900 dark:border-slate-800 p-6 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
                  <h3 className="text-[11px] font-mono tracking-widest text-brandPrimary uppercase mb-4 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary animate-pulse" />
                    Table of Contents
                  </h3>
                  <ol className="space-y-3">
                    {sections.map((s, i) => {
                      const id = `article-section-${i + 1}`;
                      const isActive = activeId === id;
                      return (
                        <li key={i}>
                          <a href={`#${id}`} className={`group flex items-center gap-3.5 rounded-xl py-2 px-3 transition-all border ${isActive ? "bg-brandPrimary/15 text-brandPrimary font-semibold shadow-xs border-brandPrimary/30" : "border-transparent hover:bg-brandBg dark:hover:bg-slate-800"}`}>
                            <span className={`w-7 shrink-0 rounded-lg px-1.5 py-1 text-center font-mono text-[10px] font-bold transition-colors ${isActive ? "bg-brandPrimary text-white shadow-xs" : "bg-brandPrimary/10 text-brandPrimary group-hover:bg-brandPrimary group-hover:text-white"}`}>
                              {String(i + 1).padStart(2, "0")}
                            </span>
                            <span className={`min-w-0 text-xs transition-colors leading-snug ${isActive ? "text-brandPrimary font-bold" : "font-medium text-brandMuted dark:text-slate-300 group-hover:text-brandInk dark:group-hover:text-white"}`}>
                              {s.heading}
                            </span>
                          </a>
                        </li>
                      );
                    })}
                    {conclusion && (() => {
                      const id = "article-conclusion";
                      const isActive = activeId === id;
                      return (
                        <li>
                          <a href={`#${id}`} className={`group flex items-center gap-3.5 rounded-xl py-2 px-3 transition-all border ${isActive ? "bg-brandPrimary/15 text-brandPrimary font-semibold shadow-xs border-brandPrimary/30" : "border-transparent hover:bg-brandBg dark:hover:bg-slate-800"}`}>
                            <span className={`w-7 shrink-0 rounded-lg px-1.5 py-1 text-center font-mono text-[10px] font-bold transition-colors ${isActive ? "bg-brandPrimary text-white shadow-xs" : "bg-brandPrimary/10 text-brandPrimary group-hover:bg-brandPrimary group-hover:text-white"}`}>
                              {String(sections.length + 1).padStart(2, "0")}
                            </span>
                            <span className={`min-w-0 text-xs transition-colors leading-snug ${isActive ? "text-brandPrimary font-bold" : "font-medium text-brandMuted dark:text-slate-300 group-hover:text-brandInk dark:group-hover:text-white"}`}>
                              Conclusion
                            </span>
                          </a>
                        </li>
                      );
                    })()}
                  </ol>
                </div>
              )}

              {/* Featured Case Study Sidebar Widget */}
              <div className="rounded-2xl border border-brandLine/80 bg-white dark:bg-slate-900 dark:border-slate-800 p-6 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
                <h3 className="text-[11px] font-mono tracking-widest text-brandPrimary uppercase mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary" />
                  Featured Case Study
                </h3>
                <Link href="/projects/sanem-national-employment-fair" className="group block rounded-xl overflow-hidden border border-brandLine/50 bg-brandBg dark:bg-slate-800 transition-all hover:border-brandPrimary/40">
                  <div className="relative w-full aspect-video bg-brandSoft">
                    <Image src="/sanem-project.png" alt="SANEM Project" fill sizes="280px" className="object-cover group-hover:scale-105 transition-transform duration-300" />
                  </div>
                  <div className="p-3.5">
                    <p className="text-xs font-bold text-brandInk dark:text-white group-hover:text-brandPrimary transition-colors">SANEM — Employment Platform</p>
                    <p className="text-[11px] text-brandMuted dark:text-slate-300 font-light mt-1 line-clamp-2">High-performance Next.js application connecting job seekers and recruiters.</p>
                  </div>
                </Link>
              </div>

              {/* Core Technologies Sidebar Widget */}
              <div className="rounded-2xl border border-brandLine/80 bg-white dark:bg-slate-900 dark:border-slate-800 p-6 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
                <h3 className="text-[11px] font-mono tracking-widest text-brandPrimary uppercase mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary" />
                  Core Tech Stack
                </h3>
                <p className="text-xs text-brandMuted dark:text-slate-300 mb-4 font-light">
                  Technologies I use to build scalable, high-speed digital products:
                </p>
                <div className="flex flex-wrap gap-2">
                  {["Next.js 16", "React 19", "Tailwind CSS", "TypeScript", "Node.js", "WordPress", "GraphQL", "REST APIs"].map((tech) => (
                    <span key={tech} className="text-[11px] font-mono bg-brandSoft dark:bg-slate-800 text-brandInk dark:text-slate-200 px-3 py-1 rounded-lg border border-brandLine">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Expert Services Sidebar Widget */}
              <div className="rounded-2xl border border-brandPrimary/30 bg-gradient-to-b from-brandPrimary/5 to-white dark:to-slate-900 p-6 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
                <h3 className="text-[11px] font-mono tracking-widest text-brandPrimary uppercase mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary animate-ping" />
                  Popular Services
                </h3>
                <p className="text-xs text-brandMuted dark:text-slate-300 mb-4 font-light">
                  Need professional web engineering or a custom solution? Explore my core offerings:
                </p>
                <ul className="space-y-2 text-xs font-semibold text-brandInk dark:text-white">
                  <li>
                    <Link href="/services" className="block p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine hover:border-brandPrimary hover:text-brandPrimary transition-all">
                      Custom Web Development
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="block p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine hover:border-brandPrimary hover:text-brandPrimary transition-all">
                      Next.js & React Apps
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="block p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine hover:border-brandPrimary hover:text-brandPrimary transition-all">
                      WordPress Solutions
                    </Link>
                  </li>
                  <li>
                    <Link href="/services" className="block p-2.5 rounded-xl bg-white dark:bg-slate-800 border border-brandLine hover:border-brandPrimary hover:text-brandPrimary transition-all">
                      Performance & SEO
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Direct Contact Sidebar Widget */}
              <div className="rounded-2xl border border-brandLine/80 bg-white dark:bg-slate-900 dark:border-slate-800 p-6 shadow-[0_4px_20px_-4px_rgba(15,23,42,0.05)]">
                <h3 className="text-[11px] font-mono tracking-widest text-brandPrimary uppercase mb-3 flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-brandPrimary" />
                  Direct Contact
                </h3>
                <p className="text-xs text-brandMuted dark:text-slate-300 mb-4 font-light">
                  Have questions or need a custom quote? Reach out directly to Malik Kashan:
                </p>
                <div className="space-y-3 text-xs">
                  <a href={`tel:${SITE.phoneIntl}`} className="flex items-center gap-2.5 text-brandInk dark:text-white hover:text-brandPrimary font-medium transition-colors">
                    <svg className="w-4 h-4 text-brandPrimary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" /></svg>
                    <span>{SITE.phoneDisplay}</span>
                  </a>
                  <a href={`mailto:${SITE.email}`} className="flex items-center gap-2.5 text-brandInk dark:text-white hover:text-brandPrimary font-medium transition-colors break-all">
                    <svg className="w-4 h-4 text-brandPrimary shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                    <span>{SITE.email}</span>
                  </a>
                </div>
              </div>

              {/* CTA */}
              <div className="rounded-2xl bg-gradient-to-br from-brandPrimary to-brandSecondary p-6 text-center shadow-xl relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-32 h-32 bg-white/10 rounded-full blur-2xl pointer-events-none" />
                <p className="text-white font-bold text-sm mb-1 uppercase tracking-tight">Need a Custom Website?</p>
                <p className="text-white/80 text-xs font-light mb-5 leading-relaxed">Fast, modern and SEO-ready — tailored for your growth.</p>
                <Link
                  href="/#contact"
                  className="inline-flex items-center justify-center px-6 py-2.5 bg-white text-brandPrimary text-[11px] font-bold uppercase tracking-widest rounded-xl hover:bg-brandSoft hover:shadow-lg transition-all"
                >
                  Get in Touch →
                </Link>
              </div>
            </aside>

          </div>
        </div>
      </main>
    </>
  );
}
