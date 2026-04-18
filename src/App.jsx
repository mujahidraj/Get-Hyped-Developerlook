import { useEffect, useLayoutEffect, useRef, useState, useCallback } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Lenis from 'lenis'
import './App.css'

/* ─── DATA ─── */
const expertiseItems = [
  {
    title: 'Social strategy',
    number: '01',
    heading: 'Slimme strategie. Sterke start.',
    text: 'We duiken diep in jouw merk, doelgroep en doelen. En vertalen data naar een duidelijk plan met formats die écht impact maken. Zo weet je precies waarom het werkt.',
    href: '/expertises/social-strategie',
    video: 'https://gethyped.b-cdn.net/MD/MD%20Loop%20Schaken.mp4',
    theme: 'theme-white',
    linkText: 'Meer over social strategie',
  },
  {
    title: 'Content creation',
    number: '02',
    heading: 'Content die opvalt en raakt.',
    text: 'We maken content die opvalt. Blijft hangen. En jouw doelgroep raakt. Creatief, snel en energiek. Altijd met het doel voor ogen.',
    href: '/expertises/content-creatie',
    video: 'https://gethyped.b-cdn.net/Expertises/Loop%20BTS%20comp.mp4',
    theme: 'theme-pink',
    linkText: 'Meer over content creatie',
  },
  {
    title: 'Activation',
    number: '03',
    heading: 'Zichtbaar waar en wanneer het telt.',
    text: 'De juiste content verdient het om gezien te worden. We verspreiden de content waar jouw doelgroep is. Zo raakt jouw merk de juiste mensen, precies waar en wanneer het telt.',
    href: '/expertises/activatie',
    video: 'https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4',
    theme: 'theme-green',
    linkText: 'Meer over activatie',
  },
  {
    title: 'Data',
    number: '04',
    heading: 'Inzichten die impact maken.',
    text: 'We duiken in de cijfers om te snappen wat écht werkt. En sturen jouw content scherp bij.',
    href: '/expertises/data',
    video: 'https://gethyped.b-cdn.net/Expertises/Data%20comp.mp4',
    theme: 'theme-blue',
    linkText: 'Meer over data',
  },
]

const workItems = [
  {
    title: <>Van nul naar vol,<br />binnen 3 weken</>,
    brand: 'Bullit',
    href: '/work/bullit',
    video: 'https://gethyped.b-cdn.net/Bullit/Bullit%20%7C%20Loop.mp4',
    borderClass: 'border-orange',
  },
  {
    title: <>Zacht in smaak,<br />sterk in beeld</>,
    brand: 'Roasta',
    href: '/work/roasta',
    video: 'https://gethyped.b-cdn.net/Roasta/roasta-loop.mp4',
    borderClass: 'border-blue',
  },
  {
    title: <>Content die écht<br />smaakt (en raakt)</>,
    brand: 'Loco',
    href: '/work/loco-loco',
    video: 'https://gethyped.b-cdn.net/Loco/loco-bites-loop.mp4',
    borderClass: 'border-green',
  },
]

const clientLogos = [
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/69241146b4df63c4ca966552_Bullit%20Digital.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68c194e6d1b186563459b107_morssinkhof.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d88f755388cc2c74ecff_salontopper.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d880bed5996600cbc586_seesing-flex.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d86cd6ba384af3c14e58_graafschap-college.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d85341bf0d7476e56a8c_fides.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d838fc5735f090bd9843_SRHK.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/6849d81e72e08110e3fd1a17_knltb.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/684b062ebc242028ca4b3ea1_tho.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/684c05642bf8f5cea7384403_de-talententuin.svg',
  'https://cdn.prod.website-files.com/6848603da8e6ac95794b74a9/68c1952f22281ee50d3620b5_zclv.svg',
]

const navLinks = [
  { href: '#expertises', label: 'Expertises' },
  { href: '#work', label: 'Work' },
  { href: '#about', label: 'About' },
  { href: '#contact', label: 'Contact' },
]

/* ─── ICONS ─── */
const FireIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 23c-4.97 0-9-3.58-9-8 0-3.19 2.13-6.17 3.79-7.84.41-.41 1.1-.1 1.09.49-.04 2.27.73 3.93 1.62 4.85.18.18.5.05.5-.21 0-2.31 1.64-5.52 4.26-7.84.4-.35 1.03-.05 1.03.48 0 3.33 1.88 5.93 3.61 7.58.33.31.61.67.86 1.07C20.6 15 21 16.46 21 18c0 2.76-4.03 5-9 5z" />
  </svg>
)

const ArrowIcon = ({ direction = 'right' }) => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    style={direction === 'down' ? { transform: 'rotate(90deg)' } : {}}
  >
    <line x1="5" y1="12" x2="19" y2="12" />
    <polyline points="12 5 19 12 12 19" />
  </svg>
)

const DiagonalArrowIcon = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="7" y1="17" x2="17" y2="7" />
    <polyline points="7 7 17 7 17 17" />
  </svg>
)

const MailIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" />
    <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
  </svg>
)

/* Social Media Icons */
const LinkedInIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" /></svg>
)
const TikTokIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" /></svg>
)
const InstagramIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" /></svg>
)
const YouTubeIcon = () => (
  <svg viewBox="0 0 24 24"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" /></svg>
)

/* ─── ROTATING BADGE SVG TEXT ─── */
const RotatingBadgeText = () => (
  <svg viewBox="0 0 200 200" width="200" height="200">
    <defs>
      <path
        id="circlePath"
        d="M 100, 100 m -80, 0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
      />
    </defs>
    <text fontSize="15" fontWeight="600" fill="#000" letterSpacing="4">
      <textPath href="#circlePath" startOffset="0%">
        GET HYPED • GET NOTICED • GET RESULTS •
      </textPath>
    </text>
  </svg>
)

const HeaderLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 208 84" fill="none" className="header-logo-svg">
    <path d="M207.793 18.4091V68.8219C207.793 77.2049 200.998 84 192.615 84H7.46524C3.34207 84 0 80.6579 0 76.5348V37.5951C0 33.8732 2.69331 30.6933 6.36831 30.0829L186.384 0.251801C197.596 -1.60491 207.793 7.04266 207.793 18.4049" fill="#FFFFFF" />
    <path d="M188.876 80.0646H55.9061V25.8317L186.618 5.34814C195.454 3.96521 203.444 10.7945 203.444 19.7408V65.4969C203.444 73.5427 196.922 80.0646 188.876 80.0646Z" fill="black" />
    <path d="M71.2635 26.8177V47.2585L67.5415 47.5957V27.3683L59.9312 28.4866V76.7781L67.5415 76.7055V56.478L71.2635 56.2305V76.6714L79.3818 76.5945V25.6226L71.2635 26.8177Z" fill="white" />
    <path d="M94.7092 23.3646L92.5452 42.7512L92.4427 44.4116L92.2378 44.4329L92.1354 42.7939L90.0055 24.0561L81.2256 25.3494L87.9482 58.2622V76.5134L96.8391 76.4323V57.75L104.142 21.9731L94.7092 23.3646Z" fill="white" />
    <path d="M159.835 25.0207V13.7695L135.377 17.3719V76.0695L159.835 75.839V64.5921L147.179 65.0274V51.2238L159.101 50.4384V39.2854L147.179 40.3695V26.5701L159.835 25.0207Z" fill="white" />
    <path d="M120.844 48.8506L116.226 49.2006V29.3018L120.844 28.7256V48.8506ZM105.943 21.7085V76.347L116.149 76.2488V58.5396L120.882 58.2878C127.071 57.9591 131.92 52.8457 131.92 46.6482V31.3805C131.92 24.2695 125.603 18.8146 118.565 19.8518L105.943 21.7128V21.7085Z" fill="white" />
    <path d="M182.598 64.7713L176.494 64.9677V21.7768L182.598 21.0128V64.7713ZM162.993 13.3042V75.8091L185.769 75.5957C192.163 75.536 197.315 70.3372 197.315 63.9433V21.7469C197.315 14.636 190.998 9.18108 183.959 10.2183L162.989 13.3085L162.993 13.3042Z" fill="white" />
    <path d="M21.5464 80.0646H34.7482V70.4738L27.1336 70.6957V59.8585L34.2873 59.4018V49.8835L27.1336 50.5494V39.7079L34.7482 38.739V29.1481L21.5464 31.214V80.0646Z" fill="black" />
    <path d="M36.7714 28.828V38.4829L42.03 37.8128V80.0646H48.3812V37.0061L54.0239 36.289V26.1262L36.7714 28.828Z" fill="black" />
    <path d="M14.2348 51.7488V41.2829L8.49394 42.0128V71.5152L14.2348 71.3488V62.6969L10.7092 62.8976V54.5146L19.5616 53.7634V80.0604H14.2391V77.3159L13.3128 78.225C12.1134 79.4031 10.5 80.0604 8.8226 80.0604H7.90491C5.48905 80.0604 3.53418 78.1012 3.53418 75.6896V39.0207C3.53418 36.1524 5.62563 33.7067 8.45978 33.2628L14.5165 32.3152C17.1671 31.9012 19.5659 33.95 19.5659 36.6305V51.2494L14.2433 51.7445L14.2348 51.7488Z" fill="black" />
  </svg>
)

const GetHypedLogo = () => (
  <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 208 84" fill="none" className="footer-logo-svg">
    <path d="M207.793 18.4091V68.8219C207.793 77.2049 200.998 84 192.615 84H7.46524C3.34207 84 0 80.6579 0 76.5348V37.5951C0 33.8732 2.69331 30.6933 6.36831 30.0829L186.384 0.251801C197.596 -1.60491 207.793 7.04266 207.793 18.4049" fill="#FAF4EC" />
    <path d="M188.876 80.0646H55.9061V25.8317L186.618 5.34814C195.454 3.96521 203.444 10.7945 203.444 19.7408V65.4969C203.444 73.5427 196.922 80.0646 188.876 80.0646Z" fill="black" />
    <path d="M71.2635 26.8177V47.2585L67.5415 47.5957V27.3683L59.9312 28.4866V76.7781L67.5415 76.7055V56.478L71.2635 56.2305V76.6714L79.3818 76.5945V25.6226L71.2635 26.8177Z" fill="white" />
    <path d="M94.7092 23.3646L92.5452 42.7512L92.4427 44.4116L92.2378 44.4329L92.1354 42.7939L90.0055 24.0561L81.2256 25.3494L87.9482 58.2622V76.5134L96.8391 76.4323V57.75L104.142 21.9731L94.7092 23.3646Z" fill="white" />
    <path d="M159.835 25.0207V13.7695L135.377 17.3719V76.0695L159.835 75.839V64.5921L147.179 65.0274V51.2238L159.101 50.4384V39.2854L147.179 40.3695V26.5701L159.835 25.0207Z" fill="white" />
    <path d="M120.844 48.8506L116.226 49.2006V29.3018L120.844 28.7256V48.8506ZM105.943 21.7085V76.347L116.149 76.2488V58.5396L120.882 58.2878C127.071 57.9591 131.92 52.8457 131.92 46.6482V31.3805C131.92 24.2695 125.603 18.8146 118.565 19.8518L105.943 21.7128V21.7085Z" fill="white" />
    <path d="M182.598 64.7713L176.494 64.9677V21.7768L182.598 21.0128V64.7713ZM162.993 13.3042V75.8091L185.769 75.5957C192.163 75.536 197.315 70.3372 197.315 63.9433V21.7469C197.315 14.636 190.998 9.18108 183.959 10.2183L162.989 13.3085L162.993 13.3042Z" fill="white" />
    <path d="M21.5464 80.0646H34.7482V70.4738L27.1336 70.6957V59.8585L34.2873 59.4018V49.8835L27.1336 50.5494V39.7079L34.7482 38.739V29.1481L21.5464 31.214V80.0646Z" fill="black" />
    <path d="M36.7714 28.828V38.4829L42.03 37.8128V80.0646H48.3812V37.0061L54.0239 36.289V26.1262L36.7714 28.828Z" fill="black" />
    <path d="M14.2348 51.7488V41.2829L8.49394 42.0128V71.5152L14.2348 71.3488V62.6969L10.7092 62.8976V54.5146L19.5616 53.7634V80.0604H14.2391V77.3159L13.3128 78.225C12.1134 79.4031 10.5 80.0604 8.8226 80.0604H7.90491C5.48905 80.0604 3.53418 78.1012 3.53418 75.6896V39.0207C3.53418 36.1524 5.62563 33.7067 8.45978 33.2628L14.5165 32.3152C17.1671 31.9012 19.5659 33.95 19.5659 36.6305V51.2494L14.2433 51.7445L14.2348 51.7488Z" fill="black" />
  </svg>
)

/* ─── WORK CARD COMPONENT ─── */
const WorkCard = ({ item, colorClass }) => {
  const videoRef = useRef(null)

  const handleMouseEnter = () => {
    if (videoRef.current) {
      videoRef.current.play().catch(() => { })
    }
  }

  const handleMouseLeave = () => {
    if (videoRef.current) {
      videoRef.current.pause()
    }
  }

  return (
    <a
      className={`work-card ${colorClass}`}
      href={item.href}
      aria-label="Case link"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      <div className="work-card_inner">
        <div className="work-card_video">
          <video
            ref={videoRef}
            loop
            muted
            playsInline
            src={item.video}
          /* Intentionally not autoPlaying so it starts on hover */
          />
        </div>

        <div className="work-card_wrap">
          <div className="work-card_content">
            <h3 className="work-card-title">{item.title}</h3>
            <div className="work-card-brand">{item.brand}</div>
          </div>

          <div className="work-card_shape">
            <div className="work-card_icon">
              <div className="work-card_icon-wrap">
                <svg xmlns="http://www.w3.org/2000/svg" height="100%" viewBox="0 0 28 27" fill="none" className="work-card_icon-svg">
                  <path d="M14.9554 26.0653L12.2003 23.337L20.4522 15.0851L0.404297 15.0851L0.404297 11.0996L20.4522 11.0996L12.2003 2.86109L14.9554 0.119385L27.9284 13.0923L14.9554 26.0653Z" fill="currentColor"></path>
                </svg>
              </div>
            </div>
            <svg xmlns="http://www.w3.org/2000/svg" width="100%" viewBox="0 0 429 254" fill="none" className="work-card_shape-svg">
              <path d="M428.625 35.0943V216.589C428.625 232.326 428.625 247.249 428.625 253.088L1.03513e-06 253.082C-1.56688e-05 250.148 0.000175319 246.808 0.000175319 239.068V77.9695C0.000175319 70.9826 5.03458 65.0132 11.904 63.8674L388.605 1.00885C409.565 -2.47661 428.625 13.7568 428.625 35.0862" fill="currentColor"></path>
            </svg>
          </div>
        </div>
      </div>
    </a>
  )
}

/* ─── APP COMPONENT ─── */
function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const expertiseSectionRef = useRef(null)
  const heroGridRef = useRef(null)
  const lenisRef = useRef(null)

  /* Scroll reveal observer */
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    )

    document.querySelectorAll('.reveal-up').forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  /* Body overflow lock when menu is open */
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  /* Lenis smooth scroll */
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
    })

    lenisRef.current = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }
    requestAnimationFrame(raf)

    // Connect Lenis to GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update)
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000)
    })
    gsap.ticker.lagSmoothing(0)

    return () => {
      lenis.destroy()
    }
  }, [])

  /* GSAP ScrollTrigger for expertise stacking */
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)

    const section = expertiseSectionRef.current
    if (!section) return undefined

    const ctx = gsap.context(() => {
      const slides = gsap.utils.toArray('.expertise-slide')

      slides.forEach((slide) => {
        const card = slide.querySelector('.expertise-content')
        if (!card) return

        ScrollTrigger.create({
          trigger: slide,
          start: 'top top+=35',
          end: 'bottom top+=35',
          pin: card,
          pinSpacing: false,
          scrub: false,
          anticipatePin: 1,
        })
      })
    }, section)

    return () => ctx.revert()
  }, [])

  /* Hero card entrance animation + mouse parallax */
  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger)
    
    const mm = gsap.matchMedia()

    mm.add('(min-width: 992px)', () => {
      const cards = gsap.utils.toArray('.hero-card')
      const rotations = [-8, 4, -4, 8]
      const yOffsets = [0, 20, 8, 30]

      // Entrance animation — cards fly in from below and fan out
      cards.forEach((card, i) => {
        gsap.fromTo(
          card,
          {
            y: 120 + i * 30,
            opacity: 0,
            rotate: 0,
            scale: 0.85,
          },
          {
            y: yOffsets[i],
            opacity: 1,
            rotate: rotations[i],
            scale: 1,
            duration: 1.1,
            delay: 0.2 + i * 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.hero-grid',
              start: 'top 90%',
              once: true,
            },
          }
        )
      })

      // Mouse parallax — cards shift subtly based on cursor
      const grid = heroGridRef.current
      if (!grid) return

      const handleMouseMove = (e) => {
        const rect = grid.getBoundingClientRect()
        const centerX = rect.left + rect.width / 2
        const centerY = rect.top + rect.height / 2
        const moveX = (e.clientX - centerX) / rect.width
        const moveY = (e.clientY - centerY) / rect.height

        cards.forEach((card, i) => {
          const depth = 1 + (i % 2) * 0.6 // alternating parallax intensity
          gsap.to(card, {
            x: moveX * 12 * depth,
            y: yOffsets[i] + moveY * 8 * depth,
            duration: 0.8,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        })
      }

      const handleMouseLeave = () => {
        cards.forEach((card, i) => {
          gsap.to(card, {
            x: 0,
            y: yOffsets[i],
            duration: 0.6,
            ease: 'power2.out',
            overwrite: 'auto',
          })
        })
      }

      grid.addEventListener('mousemove', handleMouseMove)
      grid.addEventListener('mouseleave', handleMouseLeave)

      return () => {
        grid.removeEventListener('mousemove', handleMouseMove)
        grid.removeEventListener('mouseleave', handleMouseLeave)
      }
    })

    return () => mm.revert()
  }, [])

  const scrollToSection = useCallback((id) => {
    const el = document.querySelector(id)
    if (el && lenisRef.current) {
      lenisRef.current.scrollTo(el)
    }
  }, [])

  return (
    <div className="page">
      {/* ─── NAVIGATION ─── */}
      <header className="site-nav">
        <a className="site-logo" href="/" aria-label="Home link">
          <HeaderLogo />
        </a>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((item) => (
            <a key={item.label} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>

        <a className="cta-button hide-mobile" href="#contact">
          Get Results
          <span className="icon-fire">
            <FireIcon />
          </span>
        </a>

        <button
          className={`hamburger ${menuOpen ? 'is-open' : ''}`}
          type="button"
          aria-label="Open menu"
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span />
          <span />
        </button>
      </header>

      {/* ─── MOBILE MENU ─── */}
      <div className={`mobile-menu ${menuOpen ? 'is-open' : ''}`}>
        <div className="mobile-menu-inner">
          <div className="mobile-menu-header">
            <a className="mobile-menu-logo" href="/" aria-label="Home">
              <HeaderLogo />
            </a>
            <button
              className="mobile-menu-close"
              type="button"
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              ✕
            </button>
          </div>
          <nav aria-label="Mobile Navigation">
            {navLinks.map((item) => (
              <a key={item.label} href={item.href} onClick={() => setMenuOpen(false)}>
                {item.label}
              </a>
            ))}
          </nav>
          <a className="cta-button mobile-cta" href="#contact" onClick={() => setMenuOpen(false)}>
            Get Results
            <span className="icon-fire">
              <FireIcon />
            </span>
          </a>
        </div>
      </div>

      <main>
        {/* ─── HERO SECTION ─── */}
        <section className="hero-section">
          <div className="hero-copy reveal-up">
            <h1 className='hero-title text-base'>
              Get Hyped. Get <br />Noticed. Get Results.
            </h1>
            <p>
              Klaar met gokken op content
              <br />
              die niets oplevert?
            </p>
          </div>

          <div className="hero-grid" ref={heroGridRef}>
            {/* Card 1 - Blue stat */}
            <div className="hero-card theme-blue">
              <div className="stat-card">
                <span className="stat-number">10M+</span>
                <div className="stat-info">
                  <h2>Organische views</h2>
                  <p>Groei door slimme content</p>
                </div>
              </div>
            </div>

            {/* Card 2 - Video */}
            <div className="hero-card media-card">
              <video
                autoPlay
                loop
                muted
                playsInline
                src="https://gethyped.b-cdn.net/Salontopper/Loop%20Salontopper.mp4"
              />
            </div>

            {/* Card 3 - Green stat */}
            <div className="hero-card theme-green">
              <div className="stat-card">
                <span className="stat-number">30+</span>
                <div className="stat-info">
                  <h2>Merken geholpen</h2>
                  <p>Van start-up tot multinational</p>
                </div>
              </div>
            </div>

            {/* Card 4 - Video */}
            <div className="hero-card media-card">
              <video
                autoPlay
                loop
                muted
                playsInline
                src="https://gethyped.b-cdn.net/Over%20de%20Top/overdetop-loop.mp4"
              />
            </div>
          </div>
        </section>

        {/* ─── INTRO / ABOUT SECTION ─── */}
        <section id="about" className="intro-section">
          <h2 className="reveal-up">
            Wij maken content die opvalt. Die blijft hangen. Die jouw doelgroep raakt en jouw
            merk in beweging brengt. Snel, krachtig en energiek.
          </h2>

          <div className="intro-columns">
            <video
              autoPlay
              loop
              muted
              playsInline
              src="https://gethyped.b-cdn.net/New%20Reach/new-reach-loop.mp4"
              className="reveal-up"
            />

            <div className="intro-right reveal-up">
              <p>
                We stoppen niet bij mooie plaatjes en vette beelden. We maken het meetbaar. Zo
                weet je precies wat werkt en wat niet. Nooit meer content zonder strategie. Nooit
                meer content zonder resultaat.
              </p>

              <div className="intro-bottom-row">
                <a className="outline-button" href="/about">
                  Leer ons kennen
                  <span className="btn-arrow">
                    <ArrowIcon />
                  </span>
                </a>

                <button
                  className="scroll-indicator desktop-only"
                  onClick={() => scrollToSection('#expertises')}
                  aria-label="Scroll down"
                >
                  <ArrowIcon direction="down" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* ─── EXPERTISE SECTION (STACKING CARDS) ─── */}
        <section id="expertises" className="expertise-section" ref={expertiseSectionRef}>
          {expertiseItems.map((item, index) => (
            <div
              className="expertise-slide"
              key={item.number}
              style={{ '--stack-index': index }}
            >
              <article className={`expertise-content ${item.theme}`}>
                <div className="expertise-content_top">
                  <div className="expertise-copy">
                    <span className="expertise-badge">Expertise</span>
                    <div className="expertise-card-headline">
                      <h2>{item.title}</h2>
                    </div>
                  </div>

                  <em className="expertise-number">{item.number}</em>

                  <a
                    className="expertise-media"
                    href={item.href}
                    aria-label={`Bekijk ${item.title.toLowerCase()}`}
                  >
                    <video autoPlay loop muted playsInline src={item.video} />
                  </a>
                </div>

                <div className="expertise-content_bottom">
                  <h3>{item.heading}</h3>
                  <p>{item.text}</p>
                  <a className="expertise-link" href={item.href}>
                    {item.linkText}
                    <span className="btn-arrow">
                      <ArrowIcon />
                    </span>
                  </a>
                </div>
              </article>
            </div>
          ))}
        </section>

        {/* ─── WORK / PORTFOLIO SECTION ─── */}
        <section className="work-section" id="work">
          <div className="container" style={{ position: 'relative' }}>
            <div className="work-grid">
              {/* COLUMN 1: Orange Card */}
              <div className="work-col work-col-1">
                <div className="work-head">
                  <h2>Content<br />dat scoort.</h2>
                  <p>Wij vertellen jouw verhaal. Op een manier die écht past bij jouw doelgroep. Met creatieve content die werkt en het verschil maakt.</p>
                  <a className="outline-button" href="/work">
                    Bekijk al ons werk
                    <span className="btn-arrow circle-arrow-btn">
                      <DiagonalArrowIcon />
                    </span>
                  </a>
                </div>
                <WorkCard item={workItems[0]} colorClass="card-orange" />
              </div>

              {/* COLUMN 2: Blue Card */}
              <div className="work-col work-col-2">
                <WorkCard item={workItems[1]} colorClass="card-blue" />
              </div>

              {/* COLUMN 3: Green Card */}
              <div className="work-col work-col-3">
                <WorkCard item={workItems[2]} colorClass="card-green" />
              </div>
            </div>

          </div>
        </section>

        {/* ─── CLIENTS SECTION (MARQUEE) ─── */}
        <section className="clients-section" id="clients">
          <div className="container">
            <h2>
              These brands
              <br />
              got hyped.
            </h2>
          </div>

          <div className="clients-marquee-wrapper">
            <div className="clients-marquee-track">
              {/* Double the logos for seamless infinite scroll */}
              {[...clientLogos, ...clientLogos].map((logo, i) => (
                <div key={i} className="client-logo-wrap">
                  <img src={logo} alt="Client logo" loading="lazy" />
                </div>
              ))}
            </div>
          </div>
        </section>

      </main>

      {/* ─── CTA + FOOTER SECTION ─── */}
      <footer className="site-footer">
        {/* CTA / Contact Area (above the slant) */}
        <div className="footer-cta" id="contact">
          <h2 className="reveal-up">Let&#8217;s Get Hyped!</h2>

          <div className="contact-actions">
            <a className="outline-button mail-btn" href="mailto:info@gethyped.nl">
              Mail ons direct
              <span className="btn-icon badge-black">
                <MailIcon />
              </span>
            </a>
            <a className="cta-button fire-btn" href="#contact">
              Get Results
              <span className="btn-icon badge-white">
                <FireIcon />
              </span>
            </a>
          </div>
        </div>

        {/* Diagonal Slant Divider */}
        <div className="footer-slant">
          {/* Rotating GH Badge (sits on the slant) */}
          <div className="gh-badge">
            <div className="gh-badge-inner">
              <div className="gh-badge-text">
                <RotatingBadgeText />
              </div>
              <div className="gh-badge-center">GH</div>
            </div>
          </div>
        </div>

        {/* Footer Content (below the slant) */}
        <div className="footer-content">
          {/* Large tilted logo */}
          <div className="footer-logo">
            <GetHypedLogo />
          </div>

          <div className="footer-columns">
            {/* Column: Nav + Social */}
            <div className="footer-col footer-col-center">
              <nav className="footer-nav">
                {navLinks.map((item) => (
                  <a key={item.label} href={item.href}>
                    {item.label}
                  </a>
                ))}
              </nav>

              <div className="footer-social">
                <span>Follow us</span>
                <a href="https://linkedin.com" className="social-icon" aria-label="LinkedIn" target="_blank" rel="noopener noreferrer">
                  <LinkedInIcon />
                </a>
                <a href="https://tiktok.com" className="social-icon" aria-label="TikTok" target="_blank" rel="noopener noreferrer">
                  <TikTokIcon />
                </a>
                <a href="https://instagram.com" className="social-icon" aria-label="Instagram" target="_blank" rel="noopener noreferrer">
                  <InstagramIcon />
                </a>
                <a href="https://youtube.com" className="social-icon" aria-label="YouTube" target="_blank" rel="noopener noreferrer">
                  <YouTubeIcon />
                </a>
              </div>
            </div>

            {/* Column: Contact + Address */}
            <div className="footer-col footer-col-right">
              <div className="footer-contact-block">
                <h4>Contact</h4>
                <a href="mailto:info@gethyped.nl">info@gethyped.nl</a>
                <a href="tel:+31615337496">+31 6 1533 7496</a>
              </div>
              <div className="footer-contact-block">
                <h4>Adres</h4>
                <a
                  href="https://www.google.nl/maps/dir/52.2173687,6.866555/Beltrumsestraat+6,+7141+AL+Groenlo/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Beltrumsestraat 6,<br />7141 AL Groenlo
                </a>
              </div>
            </div>
          </div>

          <div className="footer-copyright-row">
            <span>&copy; 2025 Get Hyped</span>
            <a href="https://dylanbrouwer.design/" target="_blank" rel="noopener noreferrer">
              &copy; Design by Dylan
            </a>
            <a href="#">Privacyvoorwaarden</a>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default App
