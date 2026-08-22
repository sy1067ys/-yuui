import { useState, useEffect } from 'react'
import logoImg from '@/imports/039EB3BC-D6F4-4E4E-BC77-ADBC1ABB60C6.PNG'

const NAV_LINKS = ['Collection', 'Story', 'Lookbook', 'Contact']

// Palette
const C = {
  bg: '#ffffff',
  bgAlt: '#fdf5f8',
  bgSection: '#f9edf4',
  header: '#e8b4cc',
  pink: '#c96090',
  pinkDeep: '#a84878',
  pinkLight: '#e8a8c4',
  ink: '#3d1e2c',
  inkMid: '#8c6070',
  inkLight: '#c0a0b0',
  border: 'rgba(201,96,144,0.15)',
  white: '#ffffff',
}

function Nav() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      style={{
        position: 'fixed',
        top: 0, left: 0, right: 0,
        zIndex: 100,
        padding: '0 3rem',
        height: '76px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        background: C.header,
        borderBottom: 'none',
        transition: 'box-shadow 0.3s',
        boxShadow: scrolled ? '0 2px 16px rgba(201,96,144,0.12)' : 'none',
      }}
    >
      <a href="#top" style={{ display: 'flex', alignItems: 'center', textDecoration: 'none' }}>
        <img
          src={logoImg}
          alt="Myuui"
          style={{
            height: '58px',
            width: 'auto',
            objectFit: 'contain',
            mixBlendMode: 'multiply',
          }}
        />
      </a>

      <nav style={{ display: 'flex', gap: '2.5rem' }}>
        {NAV_LINKS.map((link) => (
          <a
            key={link}
            href={`#${link.toLowerCase()}`}
            style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.68rem',
              fontWeight: 400,
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: 'rgba(255,255,255,0.85)',
              textDecoration: 'none',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = '#ffffff')}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = 'rgba(255,255,255,0.85)')}
          >
            {link}
          </a>
        ))}
      </nav>
    </header>
  )
}

function Hero() {
  return (
    <section
      id="top"
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '0 2rem',
        background: C.bg,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Soft decorative circles */}
      <div style={{
        position: 'absolute',
        top: '-120px', right: '-120px',
        width: '420px', height: '420px',
        borderRadius: '50%',
        background: 'rgba(235,180,204,0.25)',
        pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute',
        bottom: '-80px', left: '-80px',
        width: '300px', height: '300px',
        borderRadius: '50%',
        background: 'rgba(212,120,156,0.12)',
        pointerEvents: 'none',
      }} />

      {/* Logo large */}
      <img
        src={logoImg}
        alt="Myuui"
        style={{
          height: '180px',
          width: 'auto',
          objectFit: 'contain',
          marginBottom: '2.5rem',
        }}
      />

      <div style={{
        fontFamily: 'Jost, sans-serif',
        fontSize: '0.6rem',
        letterSpacing: '0.45em',
        textTransform: 'uppercase',
        color: C.pink,
        marginBottom: '1.75rem',
      }}>
        Luxury Apparel — 2025
      </div>

      <h1 style={{
        fontFamily: 'Playfair Display, Georgia, serif',
        fontSize: 'clamp(2.75rem, 6vw, 5.5rem)',
        fontWeight: 400,
        lineHeight: 1.12,
        color: C.ink,
        margin: '0 0 1.75rem 0',
        letterSpacing: '-0.01em',
      }}>
        私の夢は<br />
        <em style={{ fontStyle: 'italic', color: C.pink }}>自由に</em><br />
        選ぶもの
      </h1>

      <p style={{
        fontFamily: 'Jost, sans-serif',
        fontSize: '0.85rem',
        lineHeight: 1.9,
        color: C.inkMid,
        letterSpacing: '0.1em',
        marginBottom: '3rem',
      }}>
        勇気を添えた未来を愛せるように
      </p>

      <div style={{ display: 'flex', gap: '1.25rem', alignItems: 'center' }}>
        <a
          href="#collection"
          style={{
            fontFamily: 'Jost, sans-serif',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: C.white,
            background: C.pink,
            padding: '0.85rem 2.25rem',
            textDecoration: 'none',
            borderRadius: '2px',
            transition: 'background 0.25s',
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.background = C.pinkDeep)}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.background = C.pink)}
        >
          Collection
        </a>
        <a
          href="#story"
          style={{
            fontFamily: 'Jost, sans-serif',
            fontSize: '0.65rem',
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            color: C.inkMid,
            textDecoration: 'none',
            borderBottom: `1px solid ${C.border}`,
            paddingBottom: '2px',
            transition: 'color 0.2s',
          }}
          onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.pink)}
          onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.inkMid)}
        >
          Our Story
        </a>
      </div>

      {/* Bottom decorative dots */}
      <div style={{ display: 'flex', gap: '6px', marginTop: '4rem' }}>
        {[1, 2, 3].map((i) => (
          <div key={i} style={{
            width: '5px', height: '5px', borderRadius: '50%',
            background: i === 1 ? C.pink : C.pinkLight,
            opacity: i === 1 ? 1 : 0.5,
          }} />
        ))}
      </div>
    </section>
  )
}

function Concept() {
  const letters = [
    { char: 'My', meaning: '私', sub: 'なりたい私' },
    { char: 'Yu', meaning: '夢・実願', sub: 'したいこと' },
    { char: 'U', meaning: '自由に選ぶ', sub: 'Choose freely' },
    { char: 'U', meaning: '勇気を重ねる', sub: 'Layer on courage' },
    { char: 'i', meaning: '愛せるように', sub: 'To love' },
  ]

  return (
    <section
      id="story"
      style={{
        padding: '9rem 4rem',
        background: C.bg,
      }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: '0.58rem',
          letterSpacing: '0.45em',
          textTransform: 'uppercase',
          color: C.pink,
          marginBottom: '3.5rem',
        }}>
          The Name
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '5rem',
          alignItems: 'start',
          marginBottom: '5rem',
        }}>
          <h2 style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: 'clamp(2.25rem, 4vw, 3.5rem)',
            fontWeight: 400,
            lineHeight: 1.18,
            color: C.ink,
            margin: 0,
          }}>
            Myuui<em style={{ fontStyle: 'italic', color: C.pink }}>.</em><br />
            <span style={{ fontSize: '55%', color: C.inkLight, fontWeight: 400 }}>
              A name that holds<br />a world within.
            </span>
          </h2>
          <p style={{
            fontFamily: 'Jost, sans-serif',
            fontSize: '0.88rem',
            lineHeight: 2.1,
            color: C.inkMid,
            fontWeight: 300,
            letterSpacing: '0.04em',
            paddingTop: '0.4rem',
            margin: 0,
          }}>
            Myuuiは、なりたい自分への意志と、自由に選ぶ力と、
            勇気を重ねた先にある愛のすべてを一つの名前に込めたブランドです。
            着ることは、自分を選ぶことだと、私たちは信じています。
          </p>
        </div>

        {/* Letter grid */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(5, 1fr)',
          borderTop: `1px solid ${C.border}`,
          borderLeft: `1px solid ${C.border}`,
        }}>
          {letters.map((l, i) => (
            <div
              key={i}
              style={{
                padding: '2.25rem 1.5rem',
                borderRight: `1px solid ${C.border}`,
                borderBottom: `1px solid ${C.border}`,
                background: C.bg,
                transition: 'background 0.25s',
                cursor: 'default',
              }}
              onMouseEnter={(e) => ((e.currentTarget as HTMLElement).style.background = C.bgAlt)}
              onMouseLeave={(e) => ((e.currentTarget as HTMLElement).style.background = C.bg)}
            >
              <div style={{
                fontFamily: 'Playfair Display, Georgia, serif',
                fontSize: '2.25rem',
                fontWeight: 400,
                fontStyle: 'italic',
                color: C.pink,
                lineHeight: 1,
                marginBottom: '1rem',
              }}>
                {l.char}
              </div>
              <div style={{
                fontFamily: 'Jost, sans-serif',
                fontSize: '0.78rem',
                fontWeight: 500,
                color: C.ink,
                marginBottom: '0.3rem',
                letterSpacing: '0.04em',
              }}>
                {l.meaning}
              </div>
              <div style={{
                fontFamily: 'Jost, sans-serif',
                fontSize: '0.62rem',
                color: C.inkLight,
                letterSpacing: '0.08em',
              }}>
                {l.sub}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function CollectionItem({ item }: { item: { title: string; sub: string; num: string } }) {
  const [hovered, setHovered] = useState(false)
  return (
    <div
      style={{
        borderRight: `1px solid ${C.border}`,
        borderBottom: `1px solid ${C.border}`,
        padding: '3rem 2rem',
        background: hovered ? C.bg : 'transparent',
        transition: 'background 0.3s',
        cursor: 'pointer',
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      <div style={{
        fontFamily: 'Jost, sans-serif',
        fontSize: '0.58rem',
        letterSpacing: '0.3em',
        color: C.pinkLight,
        marginBottom: '2.5rem',
      }}>
        {item.num}
      </div>

      {/* Placeholder */}
      <div style={{
        width: '100%',
        aspectRatio: '3 / 4',
        background: hovered ? 'rgba(212,120,156,0.1)' : 'rgba(212,120,156,0.05)',
        border: `1px solid ${C.border}`,
        marginBottom: '1.75rem',
        transition: 'background 0.3s',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <span style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: '2rem',
          fontStyle: 'italic',
          color: C.pinkLight,
          opacity: 0.5,
        }}>
          {item.title[0]}
        </span>
      </div>

      <div style={{
        fontFamily: 'Playfair Display, Georgia, serif',
        fontSize: '1.15rem',
        fontWeight: 400,
        fontStyle: 'italic',
        color: C.ink,
        marginBottom: '0.4rem',
      }}>
        {item.title}
      </div>
      <div style={{
        fontFamily: 'Jost, sans-serif',
        fontSize: '0.68rem',
        color: C.inkMid,
        letterSpacing: '0.06em',
      }}>
        {item.sub}
      </div>
    </div>
  )
}

function Collection() {
  const items = [
    { title: 'Liberté', sub: '自由という名の服', num: '01' },
    { title: 'Courage', sub: '勇気を纏う', num: '02' },
    { title: 'Ensemble', sub: '共に在ること', num: '03' },
    { title: 'Amour', sub: '愛せるように', num: '04' },
  ]

  return (
    <section
      id="collection"
      style={{ padding: '9rem 4rem', background: C.bgAlt }}
    >
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'flex-end',
          marginBottom: '4rem',
        }}>
          <div>
            <div style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.58rem',
              letterSpacing: '0.45em',
              textTransform: 'uppercase',
              color: C.pink,
              marginBottom: '1rem',
            }}>
              Collection
            </div>
            <h2 style={{
              fontFamily: 'Playfair Display, Georgia, serif',
              fontSize: 'clamp(2rem, 3.5vw, 2.75rem)',
              fontWeight: 400,
              color: C.ink,
              margin: 0,
            }}>
              FW 2025 Lookbook
            </h2>
          </div>
          <a
            href="#lookbook"
            style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.62rem',
              letterSpacing: '0.2em',
              textTransform: 'uppercase',
              color: C.inkLight,
              textDecoration: 'none',
              borderBottom: `1px solid ${C.border}`,
              paddingBottom: '2px',
              transition: 'color 0.2s',
            }}
            onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.pink)}
            onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.inkLight)}
          >
            View All →
          </a>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          borderTop: `1px solid ${C.border}`,
          borderLeft: `1px solid ${C.border}`,
        }}>
          {items.map((item) => (
            <CollectionItem key={item.num} item={item} />
          ))}
        </div>
      </div>
    </section>
  )
}

function Philosophy() {
  return (
    <section style={{
      padding: '9rem 4rem',
      background: C.bgAlt,
    }}>
      <div style={{ maxWidth: '680px', margin: '0 auto', textAlign: 'center' }}>
        <div style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: '0.58rem',
          letterSpacing: '0.45em',
          textTransform: 'uppercase',
          color: C.pink,
          marginBottom: '2.5rem',
        }}>
          Philosophy
        </div>

        {/* Small logo */}
        <img
          src={logoImg}
          alt="Myuui"
          style={{
            height: '80px',
            width: 'auto',
            objectFit: 'contain',
            marginBottom: '2.5rem',
            opacity: 0.7,
          }}
        />

        <blockquote style={{
          fontFamily: 'Playfair Display, Georgia, serif',
          fontSize: 'clamp(1.5rem, 3vw, 2.25rem)',
          fontWeight: 400,
          fontStyle: 'italic',
          lineHeight: 1.7,
          color: C.ink,
          margin: '0 0 2.5rem 0',
        }}>
          "私の夢は自由に選ぶもの<br />
          <span style={{ color: C.pink }}>勇気を添えた</span><br />
          未来を愛せるように"
        </blockquote>

        {/* Pink divider */}
        <div style={{
          width: '40px', height: '2px',
          background: C.pinkLight,
          margin: '0 auto 2.5rem',
          borderRadius: '1px',
        }} />

        <p style={{
          fontFamily: 'Jost, sans-serif',
          fontSize: '0.85rem',
          lineHeight: 2.1,
          color: C.inkMid,
          fontWeight: 300,
          letterSpacing: '0.05em',
        }}>
          Myuuiは、あなたが選ぶすべての瞬間を美しくする服をつくります。<br />
          選択そのものが、あなたの物語の最初の一歩です。
        </p>
      </div>
    </section>
  )
}

function Footer() {
  return (
    <footer style={{
      padding: '5rem 4rem 3rem',
      background: C.bgAlt,
      borderTop: `1px solid ${C.border}`,
    }}>
      <div style={{ maxWidth: '1100px', margin: '0 auto' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2fr 1fr 1fr',
          gap: '4rem',
          marginBottom: '4rem',
        }}>
          <div>
            <img
              src={logoImg}
              alt="Myuui"
              style={{ height: '60px', width: 'auto', objectFit: 'contain', marginBottom: '1.25rem', display: 'block' }}
            />
            <p style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.78rem',
              lineHeight: 2,
              color: C.inkLight,
              fontWeight: 300,
              maxWidth: '260px',
              margin: 0,
            }}>
              My — Yu — U — U — i<br />
              私・夢・自由・勇気・愛
            </p>
          </div>

          <div>
            <div style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.58rem',
              letterSpacing: '0.38em',
              textTransform: 'uppercase',
              color: C.pink,
              marginBottom: '1.5rem',
            }}>
              Navigate
            </div>
            {['Collection', 'Story', 'Lookbook', 'Contact'].map((l) => (
              <div key={l} style={{ marginBottom: '0.75rem' }}>
                <a
                  href={`#${l.toLowerCase()}`}
                  style={{
                    fontFamily: 'Jost, sans-serif',
                    fontSize: '0.78rem',
                    color: C.inkMid,
                    textDecoration: 'none',
                    letterSpacing: '0.05em',
                    transition: 'color 0.2s',
                  }}
                  onMouseEnter={(e) => ((e.target as HTMLElement).style.color = C.pink)}
                  onMouseLeave={(e) => ((e.target as HTMLElement).style.color = C.inkMid)}
                >
                  {l}
                </a>
              </div>
            ))}
          </div>

          <div>
            <div style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.58rem',
              letterSpacing: '0.38em',
              textTransform: 'uppercase',
              color: C.pink,
              marginBottom: '1.5rem',
            }}>
              Contact
            </div>
            <p style={{
              fontFamily: 'Jost, sans-serif',
              fontSize: '0.78rem',
              color: C.inkMid,
              lineHeight: 2,
              fontWeight: 300,
              margin: 0,
            }}>
              info@myuui.jp<br />
              Tokyo, Japan
            </p>
          </div>
        </div>

        <div style={{
          borderTop: `1px solid ${C.border}`,
          paddingTop: '2rem',
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}>
          <span style={{
            fontFamily: 'Jost, sans-serif',
            fontSize: '0.62rem',
            color: C.inkLight,
            letterSpacing: '0.1em',
          }}>
            © 2025 Myuui. All rights reserved.
          </span>
          <span style={{
            fontFamily: 'Playfair Display, Georgia, serif',
            fontSize: '0.75rem',
            fontStyle: 'italic',
            color: C.pinkLight,
          }}>
            勇気を添えた未来を
          </span>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  return (
    <div style={{ background: C.bg, minHeight: '100vh' }}>
      <Nav />
      <Hero />
      <Concept />
      <Collection />
      <Philosophy />
      <Footer />
    </div>
  )
}
