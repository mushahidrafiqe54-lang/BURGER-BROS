import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { IMAGES } from '../data/seed';
import { PageBanner, SmartImage } from '../components/BrandUI';
import { ClipReveal, Reveal } from '../components/MotionUI';

const BLOG_CATS = ['All', 'Food News', 'Recipes', 'Restaurant Updates', 'Behind the Grill'];

export const BlogPage: React.FC = () => {
  const { blogPosts, navigate } = useApp();
  const [selectedCat, setSelectedCat] = useState('All');

  const featured = blogPosts.find((p) => p.featured) || blogPosts[0];
  const filtered = blogPosts.filter((p) =>
    selectedCat === 'All' ? true : p.category === selectedCat,
  );
  const gridPosts =
    selectedCat === 'All'
      ? filtered.filter((p) => p.id !== featured?.id)
      : filtered;

  return (
    <div className="bg-[#F8F7F4]">
      <PageBanner
        title="BROS JOURNAL"
        subtitle="Grill science, house sauce secrets, branch launches, and late-night recipes straight from the Burger Bros kitchen."
        breadcrumb={[{ label: 'Home', path: '/' }, { label: 'Blog' }]}
        image={IMAGES.classicBurger}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16 space-y-12">
        {/* Featured Article */}
        {featured && selectedCat === 'All' && (
          <article
            onClick={() => navigate(`/blog/${featured.slug}`)}
            className="group bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden grid lg:grid-cols-12 items-stretch cursor-pointer transition-all hover:shadow-[0_12px_32px_rgba(8,8,8,0.08)]"
          >
            <ClipReveal origin="left" className="lg:col-span-7 bg-[#080808] min-h-[280px] h-full overflow-hidden">
              <SmartImage
                src={featured.image}
                alt={featured.title}
                imagePosition={featured.image.includes('hero_smash_burger') ? '70% 50%' : undefined}
                className="w-full h-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-105"
              />
            </ClipReveal>
            <div className="lg:col-span-5 p-8 sm:p-10 flex flex-col justify-center">
              <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B37E00] mb-3">
                Featured · {featured.category}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#080808] leading-tight mb-4">
                {featured.title}
              </h2>
              <p className="text-sm sm:text-base text-[#5C5A55] leading-relaxed mb-6">
                {featured.excerpt}
              </p>
              <div className="flex flex-wrap items-center gap-4 text-xs text-[#5C5A55] mb-6">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" />
                  {featured.publishedAt}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5" />
                  {featured.readTime}
                </span>
              </div>
              <span className="inline-flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-[#080808] group-hover:text-[#B37E00]">
                Read Full Story
                <ArrowRight className="w-4 h-4" />
              </span>
            </div>
          </article>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2">
          {BLOG_CATS.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCat(cat)}
              className={`px-4 py-2 rounded-lg text-xs font-extrabold uppercase tracking-wider transition-colors cursor-pointer ${
                selectedCat === cat
                  ? 'bg-[#080808] text-[#FFBD24]'
                  : 'bg-white border border-[#E7E5DF] text-[#080808] hover:bg-[#FFBD24]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Articles Grid */}
        {gridPosts.length === 0 ? (
          <div className="bg-white rounded-2xl border border-[#E7E5DF] p-12 text-center">
            <h3 className="font-display text-2xl font-bold uppercase text-[#080808] mb-2">
              No Articles In This Category
            </h3>
            <p className="text-sm text-[#5C5A55] mb-5">
              Check back soon or browse all stories from the grill.
            </p>
            <button
              type="button"
              onClick={() => setSelectedCat('All')}
              className="px-6 py-2.5 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
            >
              View All Stories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {gridPosts.map((post, idx) => (
              <Reveal key={post.id} delay={idx * 70} className="h-full">
                <article
                  onClick={() => navigate(`/blog/${post.slug}`)}
                  className="group hover-lift bg-white rounded-xl border border-[#E7E5DF] overflow-hidden flex flex-col h-full cursor-pointer"
                >
                  <div className="aspect-[4/3] bg-[#080808] overflow-hidden">
                    <SmartImage
                      src={post.image}
                      alt={post.title}
                      className="w-full h-full object-cover brightness-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-108"
                    />
                  </div>
                  <div className="p-6 flex flex-col flex-1">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#5C5A55] mb-2">
                      {post.category} · {post.readTime}
                    </p>
                    <h3 className="font-display text-2xl font-bold uppercase text-[#080808] leading-snug mb-2.5 group-hover:text-[#B37E00] transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-[#5C5A55] leading-relaxed line-clamp-3 mb-5 flex-1">
                      {post.excerpt}
                    </p>
                    <div className="pt-4 border-t border-[#F0EEE9] flex items-center justify-between">
                      <span className="text-xs text-[#5C5A55]">{post.publishedAt}</span>
                      <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-[#080808] group-hover:text-[#B37E00]">
                        Read More
                        <ArrowRight className="w-3.5 h-3.5" />
                      </span>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export const BlogDetailPage: React.FC = () => {
  const { route, blogPosts, navigate } = useApp();
  const post = route.param
    ? blogPosts.find((p) => p.slug === route.param || p.id === route.param)
    : blogPosts[0];

  if (!post) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-24 text-center">
        <h1 className="font-display text-3xl font-bold uppercase mb-4">Article Not Found</h1>
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="px-6 py-3 rounded-lg bg-[#FFBD24] text-[#080808] text-xs font-extrabold uppercase tracking-wider cursor-pointer"
        >
          Back to Blog
        </button>
      </div>
    );
  }

  const others = blogPosts.filter((p) => p.id !== post.id).slice(0, 3);

  return (
    <div className="bg-[#F8F7F4] py-12 sm:py-16">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <button
          type="button"
          onClick={() => navigate('/blog')}
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#080808] hover:text-[#B37E00] mb-8 cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Journal
        </button>

        <article className="bg-white rounded-2xl border border-[#E7E5DF] overflow-hidden">
          <div className="aspect-[16/9] bg-[#080808]">
            <SmartImage src={post.image} alt={post.title} />
          </div>
          <div className="p-6 sm:p-12">
            <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-[#B37E00] mb-3">
              {post.category}
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold uppercase text-[#080808] leading-tight mb-5">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-[#5C5A55] pb-6 mb-8 border-b border-[#E7E5DF]">
              <span className="inline-flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                {post.author}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                {post.publishedAt}
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5" />
                {post.readTime}
              </span>
            </div>

            <div className="space-y-5 text-base sm:text-lg text-[#2C2A27] leading-relaxed">
              {post.content.map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </article>

        {others.length > 0 && (
          <section className="mt-14">
            <h2 className="font-display text-2xl font-bold uppercase text-[#080808] mb-6">
              More From The Grill
            </h2>
            <div className="grid sm:grid-cols-3 gap-5">
              {others.map((o) => (
                <button
                  key={o.id}
                  type="button"
                  onClick={() => navigate(`/blog/${o.slug}`)}
                  className="bg-white rounded-xl border border-[#E7E5DF] overflow-hidden text-left hover:border-[#080808] transition-colors cursor-pointer"
                >
                  <div className="aspect-[4/3] bg-[#080808]">
                    <SmartImage src={o.image} alt={o.title} />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] font-bold uppercase text-[#5C5A55] mb-1">{o.category}</p>
                    <p className="font-display text-base font-bold uppercase leading-snug text-[#080808]">
                      {o.title}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
