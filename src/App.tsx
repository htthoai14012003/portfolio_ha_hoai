import { useEffect, useState, type SVGProps, type SyntheticEvent } from 'react'
import portraitImage from './assets/anh-ca-nha/1786204907418_187940440194321317_8205378504246213857_71599ad51d9fef054147053a77e90e40.jpg'
import aboutImage from './assets/anh-ca-nha/1786204907458_187940440194321317_8205378504246213857_ff6e7b71837ba27702dbc3eb27c435d9.jpg'
import './App.css'

const seoulImage =
  'https://images.unsplash.com/photo-1583827652133-aa2934a0cea3?auto=format&fit=crop&w=1800&q=85'

const journey = [
  {
    marker: '01',
    time: 'Năm 2022',
    title: 'Bắt đầu từ những nét Hangul',
    korean: '첫걸음',
    description:
      'Làm quen với bảng chữ cái, phát âm và những cấu trúc ngữ pháp nền tảng đầu tiên.',
  },
  {
    marker: '02',
    time: '2022 — đến nay',
    title: 'Duy trì việc học đều đặn',
    korean: '꾸준함',
    description:
      'Từng bước phát triển vốn từ, khả năng nghe hiểu, đọc hiểu và cách diễn đạt bằng tiếng Hàn.',
  },
  {
    marker: '03',
    time: 'Cột mốc',
    title: 'Chinh phục TOPIK cấp 4',
    korean: '성취',
    description:
      'Một dấu mốc ghi nhận nền tảng tiếng Hàn ở trình độ trung cấp và quá trình nỗ lực bền bỉ.',
  },
  {
    marker: '04',
    time: 'Chặng tiếp theo',
    title: 'Tiếp tục tiến về phía trước',
    korean: '다음 목표',
    description:
      'Nâng cao phản xạ giao tiếp, mở rộng vốn từ học thuật và ứng dụng tiếng Hàn tự tin hơn.',
  },
]

const capabilities = [
  {
    number: '01',
    title: 'Đọc hiểu',
    korean: '읽기',
    description:
      'Nắm ý chính và thông tin quan trọng trong các văn bản tiếng Hàn ở trình độ trung cấp.',
    icon: 'book',
  },
  {
    number: '02',
    title: 'Nghe hiểu',
    korean: '듣기',
    description:
      'Theo dõi nội dung quen thuộc trong học tập, hội thoại và các tình huống thường ngày.',
    icon: 'headphones',
  },
  {
    number: '03',
    title: 'Giao tiếp',
    korean: '말하기',
    description:
      'Đang tập trung rèn phản xạ và cách diễn đạt tự nhiên hơn trong giao tiếp thực tế.',
    icon: 'message',
  },
  {
    number: '04',
    title: 'Viết & trình bày',
    korean: '쓰기',
    description:
      'Rèn cách tổ chức ý, vận dụng từ vựng và ngữ pháp để truyền đạt nội dung rõ ràng.',
    icon: 'pen',
  },
]

function ArrowUpRight(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M7 17 17 7M8 7h9v9" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function ArrowDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path d="M12 4v16m0 0 6-6m-6 6-6-6" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function CapabilityIcon({ name }: { name: string }) {
  if (name === 'headphones') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M4 14v-2a8 8 0 0 1 16 0v2M6.5 19H5a2 2 0 0 1-2-2v-2a2 2 0 0 1 2-2h1.5v6Zm11 0H19a2 2 0 0 0 2-2v-2a2 2 0 0 0-2-2h-1.5v6Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  if (name === 'message') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M20 11.5a7.5 7.5 0 0 1-8 7.5 9 9 0 0 1-3.7-.8L4 20l1.4-4A7.5 7.5 0 1 1 20 11.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M8.5 11.5h.01m3.49 0h.01m3.49 0h.01" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
      </svg>
    )
  }

  if (name === 'pen') {
    return (
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="m14.5 5.5 4 4M4 20l4.1-1 10.7-10.7a2.1 2.1 0 0 0-3-3L5.1 16 4 20Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H11a1 1 0 0 1 1 1v16a2.7 2.7 0 0 0-2.7-2.7H4V5.5Zm16 0A2.5 2.5 0 0 0 17.5 3H13a1 1 0 0 0-1 1v16a2.7 2.7 0 0 1 2.7-2.7H20V5.5Z" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const root = document.documentElement
    const items = document.querySelectorAll<HTMLElement>('[data-reveal]')
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    root.classList.add('reveal-ready')

    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'))
      return () => root.classList.remove('reveal-ready')
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px' },
    )

    items.forEach((item) => observer.observe(item))

    return () => {
      observer.disconnect()
      root.classList.remove('reveal-ready')
    }
  }, [])

  useEffect(() => {
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false)
    }
    const preventBackgroundScroll = (event: TouchEvent) => {
      if (menuOpen) event.preventDefault()
    }

    window.addEventListener('keydown', closeOnEscape)
    if (menuOpen) {
      document.addEventListener('touchmove', preventBackgroundScroll, { passive: false })
    }

    return () => {
      window.removeEventListener('keydown', closeOnEscape)
      document.removeEventListener('touchmove', preventBackgroundScroll)
    }
  }, [menuOpen])

  const hideBrokenImage = (event: SyntheticEvent<HTMLImageElement>) => {
    event.currentTarget.style.display = 'none'
    event.currentTarget.parentElement?.classList.add('image-fallback')
  }

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">
        Đi tới nội dung chính
      </a>

      <header className="site-header">
        <div className="container nav-shell">
          <a className="brand" href="#top" aria-label="Trang đầu portfolio Thu Hoài">
            <span className="brand-mark" aria-hidden="true">ㅎ</span>
            <span className="brand-name">Thu Hoài</span>
            <span className="brand-dot">.</span>
          </a>

          <nav className="desktop-nav" aria-label="Điều hướng chính">
            <a href="#chung-chi">Chứng chỉ</a>
            <a href="#gioi-thieu">Giới thiệu</a>
            <a href="#hanh-trinh">Hành trình</a>
            <a href="#nang-luc">Năng lực</a>
          </nav>

          <a className="nav-cta" href="#lien-he">
            Kết nối
            <ArrowUpRight />
          </a>

          <button
            className={`menu-toggle${menuOpen ? ' is-open' : ''}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? 'Đóng menu' : 'Mở menu'}
            onClick={() => setMenuOpen((open) => !open)}
          >
            <span />
            <span />
          </button>
        </div>

      </header>

      <div className={`mobile-nav-wrap${menuOpen ? ' is-open' : ''}`} id="mobile-navigation">
        <nav className="mobile-nav" aria-label="Điều hướng trên điện thoại">
          <a href="#chung-chi" onClick={closeMenu}>Chứng chỉ <span>01</span></a>
          <a href="#gioi-thieu" onClick={closeMenu}>Giới thiệu <span>02</span></a>
          <a href="#hanh-trinh" onClick={closeMenu}>Hành trình <span>03</span></a>
          <a href="#nang-luc" onClick={closeMenu}>Năng lực <span>04</span></a>
          <a href="#lien-he" onClick={closeMenu}>Kết nối <span>05</span></a>
        </nav>
      </div>

      <main id="main-content">
        <section className="hero-section" id="top">
          <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
          <div className="hero-orbit hero-orbit-two" aria-hidden="true" />
          <span className="hero-letter hero-letter-one" aria-hidden="true">한</span>
          <span className="hero-letter hero-letter-two" aria-hidden="true">국</span>

          <div className="container hero-grid">
            <div className="hero-copy" data-reveal>
              <p className="eyebrow">
                <span className="eyebrow-dot" />
                안녕하세요, 저는 호아이입니다.
              </p>
              <h1>
                Mình là Hà Thị
                <strong>Thu Hoài.</strong>
                <span>Tiếng Hàn là hành trình mình chọn.</span>
              </h1>
              <p className="hero-intro">
                Sinh năm 2003, hiện học tại Đại học Đại Nam. Mình bắt đầu học tiếng Hàn từ năm 2022 và đã đạt chứng chỉ TOPIK cấp 4.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#hanh-trinh">
                  Xem hành trình
                  <ArrowDown />
                </a>
                <a className="text-link" href="#gioi-thieu">
                  Tìm hiểu về mình
                  <span aria-hidden="true">→</span>
                </a>
              </div>
              <div className="hero-signature" aria-label="Portfolio tiếng Hàn">
                <span>한국어 포트폴리오</span>
                <i />
                <span>VI · KR</span>
              </div>
            </div>

            <div className="portrait-stage" data-reveal>
              <div className="portrait-backdrop" aria-hidden="true" />
              <div className="portrait-frame">
                <img
                  src={portraitImage}
                  alt="Hà Thị Thu Hoài bên những bó hoa nhiều màu"
                  onError={hideBrokenImage}
                />
              </div>
              <div className="floating-card topik-card">
                <div className="topik-seal">4</div>
                <div>
                  <span>Chứng chỉ</span>
                  <strong>TOPIK</strong>
                </div>
              </div>
              <div className="floating-card since-card">
                <span>Hành trình bắt đầu</span>
                <strong>Since ’22</strong>
              </div>
              <span className="portrait-hangul" aria-hidden="true">ㅎㅇ</span>
            </div>
          </div>

          <div className="container stats-wrap" data-reveal>
            <div className="stats-strip">
              <div className="stat-item">
                <strong>2003</strong>
                <span>Năm sinh</span>
              </div>
              <div className="stat-item">
                <strong>2022</strong>
                <span>Bắt đầu học</span>
              </div>
              <div className="stat-item stat-highlight">
                <strong>TOPIK 4</strong>
                <span>Chứng chỉ</span>
              </div>
              <div className="stat-item">
                <strong>Đại Nam</strong>
                <span>Trường đại học</span>
              </div>
            </div>
          </div>
        </section>

        <section className="section certificate-section" id="chung-chi">
          <div className="container certificate-grid">
            <div className="certificate-visual" data-reveal>
              <div className="certificate-shadow" />
              <div className="certificate-paper">
                <div className="certificate-topline">
                  <div className="certificate-logo">TOPIK</div>
                  <span>한국어능력시험</span>
                </div>
                <div className="certificate-center">
                  <p>Test of Proficiency in Korean</p>
                  <span className="certificate-level-label">Level</span>
                  <strong>4</strong>
                  <h3>HÀ THỊ THU HOÀI</h3>
                  <small>Chứng chỉ năng lực tiếng Hàn</small>
                </div>
                <div className="certificate-footer-line">
                  <span>TOPIK II</span>
                  <span>중급 · Intermediate</span>
                </div>
                <div className="certificate-watermark">BẢN MINH HỌA</div>
              </div>
              <div className="certificate-caption">
                <span>Gợi ý</span>
                <p>Thay khung này bằng ảnh chứng chỉ thật khi bạn sẵn sàng.</p>
              </div>
            </div>

            <div className="certificate-copy" data-reveal>
              <p className="section-kicker"><span>01</span> Chứng chỉ</p>
              <p className="certificate-korean">한국어능력시험</p>
              <h2>TOPIK II<br /><strong>Cấp độ 4</strong></h2>
              <p className="certificate-description">
                Cột mốc ghi nhận quá trình học tiếng Hàn từ năm 2022 và là động lực để mình tiếp tục chinh phục những mục tiêu cao hơn.
              </p>
              <div className="certificate-facts">
                <div>
                  <span>Chứng nhận</span>
                  <strong>TOPIK</strong>
                </div>
                <div>
                  <span>Cấp độ</span>
                  <strong>Level 4</strong>
                </div>
              </div>
              <a className="text-link certificate-link" href="#lien-he">
                Cùng kết nối với mình
                <span aria-hidden="true">→</span>
              </a>
            </div>
          </div>
        </section>

        <section className="section about-section" id="gioi-thieu">
          <div className="container">
            <header className="section-heading split-heading" data-reveal>
              <div>
                <p className="section-kicker"><span>02</span> Giới thiệu</p>
                <h2>Một chút về Hoài</h2>
              </div>
              <p className="heading-korean">저를 소개합니다</p>
            </header>

            <div className="about-grid">
              <div className="about-visual" data-reveal>
                <div className="study-image">
                  <img
                    src={aboutImage}
                    alt="Hà Thị Thu Hoài cầm hoa trong công viên"
                    onError={hideBrokenImage}
                  />
                </div>
                <div className="blue-quote">
                  <span className="quote-mark">“</span>
                  <p>천천히, 하지만 꾸준히.</p>
                  <small>Chậm rãi, nhưng luôn bền bỉ.</small>
                </div>
              </div>

              <div className="about-copy" data-reveal>
                <p className="lead-copy">
                  Mình tin rằng học một ngôn ngữ mới cũng là học thêm một cách để nhìn thế giới.
                </p>
                <p>
                  Từ những nét Hangul đầu tiên vào năm 2022, mình đã kiên trì xây dựng nền tảng và từng bước chinh phục TOPIK cấp 4. Với mình, mỗi từ mới và mỗi cấu trúc ngữ pháp đều là một bước tiến nhỏ nhưng có ý nghĩa.
                </p>
                <p>
                  Hiện tại, mình tiếp tục trau dồi tiếng Hàn để sử dụng ngôn ngữ này tự tin hơn trong học tập, giao tiếp và môi trường làm việc sau này.
                </p>

                <dl className="profile-list">
                  <div>
                    <dt>Họ và tên</dt>
                    <dd>Hà Thị Thu Hoài</dd>
                  </div>
                  <div>
                    <dt>Năm sinh</dt>
                    <dd>2003</dd>
                  </div>
                  <div>
                    <dt>Học tập</dt>
                    <dd>Đại học Đại Nam</dd>
                  </div>
                  <div>
                    <dt>Ngôn ngữ</dt>
                    <dd>Tiếng Việt · Tiếng Hàn</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="section journey-section" id="hanh-trinh">
          <span className="journey-character" aria-hidden="true">길</span>
          <div className="container">
            <header className="section-heading journey-heading" data-reveal>
              <p className="section-kicker section-kicker-light"><span>03</span> Hành trình</p>
              <div className="journey-title-row">
                <h2>Từng bước tạo nên<br />một hành trình.</h2>
                <p>배움에는 끝이 없다<br /><span>Việc học không có điểm kết thúc.</span></p>
              </div>
            </header>

            <ol className="timeline">
              {journey.map((item, index) => (
                <li key={item.marker} className="timeline-item" data-reveal style={{ '--delay': `${index * 80}ms` } as React.CSSProperties}>
                  <div className="timeline-marker">
                    <span>{item.marker}</span>
                  </div>
                  <div className="timeline-card">
                    <div className="timeline-meta">
                      <span>{item.time}</span>
                      <em>{item.korean}</em>
                    </div>
                    <h3>{item.title}</h3>
                    <p>{item.description}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section capability-section" id="nang-luc">
          <div className="container">
            <header className="section-heading capability-heading" data-reveal>
              <div>
                <p className="section-kicker"><span>04</span> Năng lực</p>
                <h2>Nền tảng mình đang có</h2>
              </div>
              <p>
                Khả năng tiếng Hàn được xây dựng từ quá trình học tập liên tục và cột mốc TOPIK cấp 4.
              </p>
            </header>

            <div className="capability-grid">
              {capabilities.map((item, index) => (
                <article className="capability-card" key={item.number} data-reveal style={{ '--delay': `${index * 70}ms` } as React.CSSProperties}>
                  <div className="capability-card-top">
                    <span className="capability-icon"><CapabilityIcon name={item.icon} /></span>
                    <span className="capability-number">{item.number}</span>
                  </div>
                  <p className="capability-korean">{item.korean}</p>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                  <span className="capability-tag">Nền tảng trung cấp</span>
                </article>
              ))}
            </div>

            <div className="goal-banner" data-reveal>
              <img
                src={seoulImage}
                alt="Khung cảnh thành phố Seoul nhìn từ trên cao"
                onError={hideBrokenImage}
              />
              <div className="goal-overlay" />
              <span className="image-note image-note-on-photo">Ảnh minh họa · Seoul</span>
              <div className="goal-content">
                <p>Điều mình đang hướng tới</p>
                <h3>Sử dụng tiếng Hàn tự tin hơn trong học tập, giao tiếp và công việc.</h3>
                <div className="goal-word" aria-hidden="true">꿈</div>
              </div>
            </div>
          </div>
        </section>

        <section className="contact-section" id="lien-he">
          <div className="contact-pattern" aria-hidden="true">함께</div>
          <div className="container contact-inner" data-reveal>
            <p className="contact-kicker">함께 이야기해요 · Cùng trò chuyện nhé</p>
            <h2>Cùng viết tiếp<br />một câu chuyện <em>màu xanh.</em></h2>
            <p className="contact-lead">
              Mình luôn sẵn sàng kết nối, học hỏi và đón nhận những cơ hội mới liên quan đến tiếng Hàn.
            </p>

            <div className="contact-row">
              <a
                className="contact-placeholder contact-link"
                href="mailto:htthoai14012003@gmail.com"
                aria-label="Gửi email cho Hà Thị Thu Hoài"
              >
                <span>Email</span>
                <strong>htthoai14012003@gmail.com</strong>
              </a>
              <a
                className="contact-placeholder contact-link"
                href="tel:0347520478"
                aria-label="Gọi cho Hà Thị Thu Hoài theo số 0347 520 478"
              >
                <span>Số điện thoại</span>
                <strong>0347 520 478</strong>
              </a>
              <a className="back-to-top" href="#top">
                Trở về đầu trang
                <ArrowUpRight />
              </a>
            </div>
          </div>
        </section>
      </main>

      <footer className="site-footer">
        <div className="container footer-inner">
          <div>
            <a className="brand footer-brand" href="#top">
              <span className="brand-mark" aria-hidden="true">ㅎ</span>
              <span className="brand-name">Thu Hoài</span>
              <span className="brand-dot">.</span>
            </a>
            <p>한국어 포트폴리오 · Portfolio tiếng Hàn</p>
          </div>
          <p className="footer-copy">© 2026 Hà Thị Thu Hoài</p>
          <p className="photo-credits">
            Ảnh Seoul từ{' '}
            <a href="https://unsplash.com/photos/aerial-view-of-city-buildings-during-daytime--U7uNzuT5ps" target="_blank" rel="noreferrer">Unsplash</a>
          </p>
        </div>
      </footer>
    </div>
  )
}

export default App
