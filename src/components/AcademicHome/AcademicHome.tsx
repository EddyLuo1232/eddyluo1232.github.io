import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from '../../contexts/LanguageContext';
import {
  aboutContent,
  awardItems,
  badNewsItems,
  educationItems,
  experienceItems,
  goodNewsItems,
  interestGroups,
  interestIntro,
  personalInfo,
  preprints,
  publications,
  quote,
  socialLinks,
  studentMentees
} from '../../data';
import type { NewsItem, Publication, TimelineItem } from '../../types';
import HeadingLabel, { type HeadingIcon } from './HeadingLabel';
import './AcademicHome.css';

const getInitialClass = (initials: string) => initials.length > 2 ? 'wide' : '';
const getVenueLabel = (badge: string) => badge.replace(/'?\d{4}/, '').trim();
const getPublicationActionIcon = (label: string) => {
  if (label === '[Code]') return 'fab fa-github';
  if (label === '[Project Page]') return 'fas fa-globe';
  return '';
};
const getPublicationActionLabel = (label: string) => label.replace(/^\[|\]$/g, '');
const VISITOR_MAP_SCRIPT_SRC = '//mapmyvisitors.com/map.js?d=7CTeFyC3wT_A3DlE7A976YOUbxvdVPWluGcvGoy_E6A&cl=ffffff&w=a';
const CLARITY_PROJECT_ID = 'xzzdv845p3';

type ClarityFunction = ((...args: unknown[]) => void) & { q?: unknown[][] };
type WindowWithClarity = Window & { clarity?: ClarityFunction };

const VisitorMap: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;

    if (!container) {
      return;
    }

    container.replaceChildren();

    const existingScript = document.getElementById('mapmyvisitors');
    existingScript?.remove();

    const script = document.createElement('script');
    script.type = 'text/javascript';
    script.id = 'mapmyvisitors';
    script.src = VISITOR_MAP_SCRIPT_SRC;
    container.appendChild(script);

    const clarityWindow = window as WindowWithClarity;
    if (!clarityWindow.clarity) {
      const clarity: ClarityFunction = (...args) => {
        (clarity.q ??= []).push(args);
      };
      clarityWindow.clarity = clarity;
    }

    if (!document.getElementById('microsoft-clarity')) {
      const clarityScript = document.createElement('script');
      clarityScript.async = true;
      clarityScript.id = 'microsoft-clarity';
      clarityScript.src = `https://www.clarity.ms/tag/${CLARITY_PROJECT_ID}`;
      document.head.appendChild(clarityScript);
    }

    return () => {
      container.replaceChildren();
    };
  }, []);

  return <div ref={containerRef} className="academic-visitor-map" />;
};

const TimelineList: React.FC<{ title: string; icon: HeadingIcon; items: TimelineItem[] }> = ({ title, icon, items }) => {
  const { t } = useLanguage();

  return (
    <div className="academic-timeline-column">
      <h2><HeadingLabel icon={icon}>{title}</HeadingLabel></h2>
      <ul className="academic-timeline-list">
        {items.map((item) => {
          const itemName = t(item.name);

          return (
            <li key={item.id} className="academic-timeline-item">
              {item.logo ? (
                <div className={`academic-logo-mark academic-logo-${item.id}`}>
                  <img src={item.logo} alt={itemName} />
                </div>
              ) : (
                <div className={`academic-initials ${getInitialClass(item.initials)}`}>{item.initials}</div>
              )}
              <div className="academic-timeline-body">
                <div className="academic-timeline-heading">
                  <strong>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noopener noreferrer">
                        {itemName}
                      </a>
                    ) : (
                      itemName
                    )}
                  </strong>
                  <span>{t(item.date)}</span>
                </div>
                {item.dept && <p className="academic-muted">{t(item.dept)}</p>}
                <p>{t(item.position)}</p>
                {item.detail && <p className="academic-detail">{t(item.detail)}</p>}
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};

const PublicationVideo: React.FC<{
  video: NonNullable<Publication['video']>;
  poster: string;
  name: string;
}> = ({ video, poster, name }) => {
  const { t } = useLanguage();
  const preview = useRef<HTMLVideoElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const player = useRef<HTMLVideoElement>(null);
  const label = t({ en: `${name} demo`, zh: `${name} 演示视频` });

  useEffect(() => {
    const clip = preview.current;
    const modal = dialog.current;
    if (!clip || !modal) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
    let visible = false;
    const updatePreview = () => {
      if (visible && !modal.open && !reducedMotion.matches) {
        // Leave the poster clickable when autoplay is disabled.
        clip.play().catch(() => {});
      } else {
        clip.pause();
      }
    };
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePreview();
    });
    observer.observe(clip);
    modal.addEventListener('close', updatePreview);
    reducedMotion.addEventListener('change', updatePreview);
    return () => {
      observer.disconnect();
      modal.removeEventListener('close', updatePreview);
      reducedMotion.removeEventListener('change', updatePreview);
    };
  }, []);

  const openVideo = () => {
    preview.current?.pause();
    dialog.current?.showModal();
    if (player.current) player.current.currentTime = 0;
    // Native controls remain available if the browser blocks playback.
    player.current?.play().catch(() => {});
  };

  return (
    <>
      <button
        type="button"
        className="academic-video-preview"
        aria-haspopup="dialog"
        aria-label={t({ en: `Enlarge and play ${label}`, zh: `放大播放 ${label}` })}
        onClick={openVideo}
      >
        <video
          ref={preview}
          src={video.preview}
          poster={poster}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
        />
        <span aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5">
            <path d="M9 2h5v5M14 2 9 7M7 14H2V9M2 14l5-5" />
          </svg>
        </span>
      </button>
      <dialog
        ref={dialog}
        className="academic-video-dialog"
        aria-label={label}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        onClose={() => player.current?.pause()}
      >
        <button
          type="button"
          aria-label={t({ en: 'Close video', zh: '关闭视频' })}
          onClick={() => dialog.current?.close()}
        >
          ×
        </button>
        <video ref={player} src={video.src} poster={poster} aria-label={label} controls playsInline preload="none" />
      </dialog>
    </>
  );
};

const PublicationItem: React.FC<{ publication: Publication }> = ({ publication }) => {
  const { t } = useLanguage();
  const paperLink = publication.links.find((link) => link.label.en === '[Paper]');
  const pressLink = publication.links.find((link) => link.label.en === '[机器之心 Synced]');
  const actionLinks = publication.links.filter((link) => (
    link.label.en !== '[Paper]' && link.label.en !== '[机器之心 Synced]'
  ));
  const venueLabel = publication.badge
    ? getVenueLabel(publication.badge)
    : publication.badgeLogoAlt ?? t({ en: 'Paper', zh: '论文' });
  const badgeClassName = [
    'academic-publication-badge',
    publication.badge?.includes('ACL') ? 'academic-publication-badge-acl' : '',
    publication.badge?.includes('CIKM') ? 'academic-publication-badge-cikm' : '',
    publication.badge === 'Arxiv' ? 'academic-publication-badge-arxiv' : ''
  ].filter(Boolean).join(' ');
  const badgeContent = (
    <>
      {publication.badgeLogo ? (
        <img src={publication.badgeLogo} alt={publication.badgeLogoAlt ?? publication.badge ?? venueLabel} loading="lazy" decoding="async" />
      ) : null}
      {(publication.badge || !publication.badgeLogo) && <em>{venueLabel}</em>}
    </>
  );
  return (
    <article className="academic-publication">
      <div className="academic-publication-media">
        {publication.video ? (
          <PublicationVideo video={publication.video} poster={publication.image} name={publication.alt} />
        ) : (
          <a className="academic-publication-image" href={paperLink?.href} target="_blank" rel="noopener noreferrer">
            <img src={publication.image} alt={publication.alt} loading="lazy" decoding="async" />
          </a>
        )}
      </div>
      <div className="academic-publication-body">
        <h3 dangerouslySetInnerHTML={{ __html: t(publication.title) }} />
        <p dangerouslySetInnerHTML={{ __html: publication.authors }} />
        <div className="academic-publication-links">
          {paperLink?.href ? (
            <a className={badgeClassName} href={paperLink.href} target="_blank" rel="noopener noreferrer" title={venueLabel}>
              {badgeContent}
            </a>
          ) : (
            <span className={badgeClassName} title={venueLabel}>
              {badgeContent}
            </span>
          )}
          {actionLinks.map((link) => (
            link.href ? (() => {
              const iconClassName = getPublicationActionIcon(link.label.en);
              const actionLabel = getPublicationActionLabel(t(link.label));
              const isHuggingFaceDataset = link.icon === 'huggingface';
              const isIconAction = Boolean(iconClassName) || isHuggingFaceDataset;

              return (
                <a
                  key={`${publication.id}-${link.href}`}
                  className={isIconAction ? 'academic-publication-icon-link' : undefined}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={isIconAction ? actionLabel : undefined}
                  title={isIconAction ? actionLabel : undefined}
                >
                  {isHuggingFaceDataset ? (
                    <img
                      className="academic-publication-huggingface-icon"
                      src="/images/icons/huggingface.png"
                      alt=""
                      aria-hidden="true"
                    />
                  ) : iconClassName ? (
                    <i className={iconClassName} aria-hidden="true"></i>
                  ) : (
                    t(link.label)
                  )}
                </a>
              );
            })() : (
              <span key={`${publication.id}-${t(link.label)}`}>{t(link.label)}</span>
            )
          ))}
        </div>
        {publication.presentation && (
          <p className="academic-publication-note academic-publication-presentation">
            <span>{publication.presentation.venue}</span>
            <span className="academic-publication-presentation-separator" aria-hidden="true"> · </span>
            <strong>{t(publication.presentation.distinction)}</strong>
          </p>
        )}
        {publication.award && <p className="academic-publication-note">{t(publication.award)}</p>}
        {publication.integrations && (
          <p className="academic-publication-note">
            {t({ en: 'Integrated into: ', zh: '已集成到：' })}
            {publication.integrations.map((integration, index) => (
              <React.Fragment key={integration.href}>
                {index > 0 && ' · '}
                <a href={integration.href} target="_blank" rel="noopener noreferrer">{t(integration.label)}</a>
              </React.Fragment>
            ))}
          </p>
        )}
        {publication.educationalUses?.map((educationalUse) => {
          const description = `${t(educationalUse.label)}${t(educationalUse.institution)} · ${t(educationalUse.context)}`;

          return (
            <p className="academic-publication-note academic-publication-education" key={educationalUse.href}>
              <a href={educationalUse.href} target="_blank" rel="noopener noreferrer" title={description} aria-label={description}>
                <span className="academic-education-institution">{t(educationalUse.institution)}</span>
                <span className="academic-education-summary">{t(educationalUse.summary)}</span>
              </a>
            </p>
          );
        })}
        {(publication.stats || pressLink) && (
          <p className="academic-publication-note">
            {publication.stats && t(publication.stats)}
            {publication.stats && pressLink?.href && ' · '}
            {pressLink?.href && (
              <a href={pressLink.href} target="_blank" rel="noopener noreferrer">
                {getPublicationActionLabel(t(pressLink.label))}
              </a>
            )}
          </p>
        )}
      </div>
    </article>
  );
};

const AcademicHome: React.FC = () => {
  const { language, t } = useLanguage();
  const [isAnimeAvatar, setIsAnimeAvatar] = useState(false);
  const [newsMode, setNewsMode] = useState<'good' | 'bad'>('good');

  const sortedNews = useMemo(() => {
    const activeNewsItems = newsMode === 'good' ? goodNewsItems : badNewsItems;

    return [...activeNewsItems]
      .sort((first, second) => {
        const toSortableDate = (date: string) => {
          const [year, month = 0, day = 0] = date.split('.').map(Number);
          return year * 10000 + month * 100 + day;
        };

        return toSortableDate(second.date) - toSortableDate(first.date);
      });
  }, [newsMode]);

  const groupedNews = useMemo(() => (
    sortedNews.reduce<Array<{ year: string; items: NewsItem[] }>>((groups, item) => {
      const year = item.date.split('.')[0];
      const previousGroup = groups[groups.length - 1];

      if (previousGroup?.year === year) {
        previousGroup.items.push(item);
      } else {
        groups.push({ year, items: [item] });
      }

      return groups;
    }, [])
  ), [sortedNews]);

  const formatNewsMonth = (date: string) => {
    const [, month] = date.split('.');

    if (!month) {
      return '';
    }

    const monthIndex = Number(month) - 1;
    const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

    return language === 'zh' ? `${Number(month)}月` : monthNames[monthIndex];
  };

  const handleInterestToggle = (event: React.MouseEvent<HTMLElement>) => {
    event.preventDefault();

    const summary = event.currentTarget;
    const details = summary.parentElement as HTMLDetailsElement | null;
    const content = details?.querySelector<HTMLElement>(':scope > .academic-interest-content');

    if (!details || !content || details.dataset.animating === 'true') {
      return;
    }

    const opening = !details.open;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      details.open = opening;
      return;
    }

    details.dataset.animating = 'true';
    details.style.overflow = 'hidden';

    if (opening) {
      details.open = true;
    }

    const collapsedHeight = summary.getBoundingClientRect().height;
    const expandedHeight = collapsedHeight + content.getBoundingClientRect().height;
    const startHeight = opening ? collapsedHeight : details.getBoundingClientRect().height;
    const endHeight = opening ? expandedHeight : collapsedHeight;
    const timing: KeyframeAnimationOptions = {
      duration: 220,
      easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
      fill: 'both'
    };

    const heightAnimation = details.animate(
      [{ height: `${startHeight}px` }, { height: `${endHeight}px` }],
      timing
    );
    const contentAnimation = content.animate(
      opening
        ? [
            { opacity: 0, transform: 'translateY(-5px)' },
            { opacity: 1, transform: 'translateY(0)' }
          ]
        : [
            { opacity: 1, transform: 'translateY(0)' },
            { opacity: 0, transform: 'translateY(-5px)' }
          ],
      timing
    );

    heightAnimation.addEventListener('finish', () => {
      if (!opening) {
        details.open = false;
      }

      heightAnimation.cancel();
      contentAnimation.cancel();
      details.style.removeProperty('overflow');
      delete details.dataset.animating;
    }, { once: true });
  };

  return (
    <main className="academic-page">
      <div className="academic-shell">
        <div className="academic-main">
          <section className="academic-panel academic-intro" id="about" aria-label={personalInfo.name}>
            <button
              className="academic-avatar-button"
              onClick={() => setIsAnimeAvatar((value) => !value)}
              title={language === 'zh' ? '切换头像' : 'Click to switch avatar'}
            >
              <img
                src={isAnimeAvatar ? personalInfo.profileImages.anime : personalInfo.profileImages.photo}
                alt={isAnimeAvatar ? 'Eddy anime avatar' : 'Eddy Luo'}
              />
            </button>
            <div className="academic-bio">
              <div dangerouslySetInnerHTML={{ __html: t(aboutContent.bio) }} />
              <p className="academic-phd-notice">
                {t({ en: 'I am seeking PhD opportunities for Fall 2027.', zh: '我正在寻找 2027 年秋季入学的 PhD 机会。' })}
                {' '}{t({ en: 'You can contact me by email: ', zh: '这是我的联系方式：邮箱 ' })}luo.1455[at]uga[dot]edu
              </p>
            </div>
            <nav className="academic-socials" aria-label={t({ en: 'Profiles and resume', zh: '个人主页与简历' })}>
              {socialLinks.map((link) => (
                <a key={link.id} href={link.href} target="_blank" rel="noopener noreferrer" aria-label={t(link.label)} title={t(link.label)}>
                  <i className={link.icon} aria-hidden="true"></i>
                </a>
              ))}
            </nav>
          </section>

          <section className="academic-panel academic-quote" aria-label={t({ en: 'Quote', zh: '引语' })}>
            <blockquote>
              <p>{t(quote.text)}</p>
              <cite>{t(quote.author)}</cite>
            </blockquote>
          </section>

          <div className="academic-news-awards">
            <section className="academic-panel academic-awards" id="awards" aria-labelledby="awards-heading">
              <div className="academic-section-heading">
                <h2 id="awards-heading"><HeadingLabel icon="awards">{t({ en: 'Honors & Awards', zh: '荣誉与奖项' })}</HeadingLabel></h2>
              </div>
              <ul>
                {awardItems.map((award) => (
                  <li key={award.id}>
                    <div className="academic-award-body">
                      <span>{t(award.name)}</span>
                      <span className="academic-award-institution">{t(award.institution)}</span>
                    </div>
                    <span className="academic-award-date">{t(award.date)}</span>
                    {award.detail && <p>{t(award.detail)}</p>}
                  </li>
                ))}
              </ul>
            </section>
            <section className="academic-panel academic-news-panel" id="news">
              <div className="academic-section-heading academic-news-heading">
                <h2><HeadingLabel icon="news">{t({ en: 'News', zh: '动态' })}</HeadingLabel></h2>
                <div
                  className="academic-news-toggle"
                  role="group"
                  aria-label={t({ en: 'Choose a timeline view', zh: '选择时间线视角' })}
                >
                  <button
                    type="button"
                    className={`academic-news-toggle-button academic-news-toggle-good${newsMode === 'good' ? ' is-active' : ''}`}
                    aria-pressed={newsMode === 'good'}
                    onClick={() => setNewsMode('good')}
                  >
                    {t({ en: 'Milestones', zh: '里程碑' })}
                  </button>
                  <button
                    type="button"
                    className={`academic-news-toggle-button academic-news-toggle-bad${newsMode === 'bad' ? ' is-active' : ''}`}
                    aria-pressed={newsMode === 'bad'}
                    onClick={() => setNewsMode('bad')}
                  >
                    {t({ en: 'Detours', zh: '转折' })}
                  </button>
                </div>
              </div>
              <div
                key={newsMode}
                id="news-timeline"
                className={`academic-card-body academic-news-list academic-news-list-${newsMode}`}
                role="region"
                aria-live="polite"
                aria-label={t(newsMode === 'good'
                  ? { en: 'Milestones timeline', zh: '里程碑时间线' }
                  : { en: 'Detours timeline', zh: '转折时间线' })}
                tabIndex={0}
              >
                {groupedNews.map((group) => (
                  <div
                    key={group.year}
                    className="academic-news-year-group"
                    role="group"
                    aria-labelledby={`news-${newsMode}-${group.year}`}
                  >
                    {group.items.map((item) => (
                      <article key={item.id} className="academic-news-item">
                        <div className="academic-news-copy">
                          {item.tag && (
                            <span className={`academic-news-tag academic-news-tag-${item.tag.en.toLowerCase()}`}>
                              {t(item.tag)}
                            </span>
                          )}
                          <span dangerouslySetInnerHTML={{ __html: t(item.content) }} />
                        </div>
                        {formatNewsMonth(item.date) && (
                          <time dateTime={item.date.split('.').slice(0, 2).join('-')}>
                            {formatNewsMonth(item.date)}
                          </time>
                        )}
                      </article>
                    ))}
                    <div className="academic-news-year-marker" id={`news-${newsMode}-${group.year}`}>
                      <time dateTime={group.year}>{group.year}</time>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          <section className="academic-panel" id="publications">
            <div className="academic-section-heading">
              <h2><HeadingLabel icon="preprints">{t({ en: 'Selected Preprints', zh: '精选预印本' })}</HeadingLabel></h2>
            </div>
            <div className="academic-card-body academic-publication-list">
              {preprints.map((publication) => (
                <PublicationItem key={publication.id} publication={publication} />
              ))}
            </div>
          </section>

          <section className="academic-panel">
            <div className="academic-section-heading">
              <h2><HeadingLabel icon="publications">{t({ en: 'Selected Publications', zh: '精选发表论文' })}</HeadingLabel></h2>
            </div>
            <div className="academic-card-body academic-publication-list">
              {publications.map((publication) => (
                <PublicationItem key={publication.id} publication={publication} />
              ))}
            </div>
          </section>

          <section className="academic-panel" id="mentees" aria-labelledby="mentees-heading">
            <div className="academic-section-heading">
              <h2 id="mentees-heading"><HeadingLabel icon="mentees">{t({ en: 'Student Mentees', zh: '指导学生' })}</HeadingLabel></h2>
            </div>
            <ul className="academic-mentee-list">
              {studentMentees.map((student) => (
                <li key={student.id}>
                  <a href={student.href} target="_blank" rel="noopener noreferrer">
                    {student.name}
                  </a>
                  <span className="academic-mentee-destination">
                    <span aria-hidden="true">→</span>
                    <span>{t(student.destination)} <time dateTime={student.year}>({student.year})</time></span>
                  </span>
                </li>
              ))}
            </ul>
          </section>

          <section className="academic-panel academic-experience-grid" id="experience">
            <TimelineList title={t({ en: 'Education', zh: '教育经历' })} icon="education" items={educationItems} />
            <TimelineList title={t({ en: 'Internships', zh: '实习经历' })} icon="internships" items={experienceItems} />
          </section>

          <section className="academic-panel" id="interests">
            <div className="academic-section-heading">
              <h2 className="academic-interest-heading-title">
                <HeadingLabel icon="interests">{t({ en: 'Interests', zh: '兴趣' })}</HeadingLabel>
                <span className="academic-interest-heading-note">
                  {t({ en: '(If You’d Like to Know Me)', zh: '（如果你想了解我）' })}
                </span>
              </h2>
            </div>
            <div className="academic-card-body academic-interests">
              <p className="academic-interest-intro" dangerouslySetInnerHTML={{ __html: t(interestIntro) }} />
              <div className="academic-interest-listing">
                {interestGroups.map((group) => (
                  <details
                    key={group.id}
                    className={`academic-interest-row academic-interest-row-${group.id}`}
                  >
                    <summary onClick={handleInterestToggle}>
                      <h3>{t(group.title)}</h3>
                    </summary>
                    <div className="academic-interest-content">
                      {group.items.length > 0 && (
                        <ul className="academic-interest-list">
                          {group.items.map((item) => (
                            <li key={item.id}>
                              {item.creator ? (
                                <span className="academic-interest-work-title">
                                  <span className="academic-interest-work-creator">{t(item.creator)}</span>
                                  <span className="academic-interest-work-name">{t(item.title)}</span>
                                </span>
                              ) : (
                                <span>{t(item.title)}</span>
                              )}
                              {item.detail && (
                                <em className={item.detailTone ? `academic-interest-detail-${item.detailTone}` : undefined}>
                                  {t(item.detail)}
                                </em>
                              )}
                            </li>
                          ))}
                        </ul>
                      )}
                      {group.visuals && (
                        <div className={`academic-interest-photo-grid${group.visuals.length === 1 ? ' academic-interest-photo-grid-single' : ''}`}>
                          {group.visuals.map((visual) => (
                            <a
                              key={visual.src}
                              className={`academic-interest-visual academic-interest-visual-${visual.variant}`}
                              href={visual.src}
                              target="_blank"
                              rel="noopener noreferrer"
                              aria-label={t({ en: 'View full image', zh: '查看大图' })}
                            >
                              <img
                                src={visual.src}
                                alt={t(visual.alt)}
                                loading="lazy"
                                decoding="async"
                              />
                            </a>
                          ))}
                        </div>
                      )}
                    </div>
                  </details>
                ))}
              </div>
            </div>
          </section>

          <section className="academic-visitor-panel" aria-hidden="true">
            <VisitorMap />
          </section>
        </div>
      </div>
    </main>
  );
};

export default AcademicHome;
