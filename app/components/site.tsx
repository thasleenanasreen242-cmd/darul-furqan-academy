"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import BackButton from "./BackButton";

const links = [
  ["/", "Home"], ["/about", "About Us"], ["/programmes", "Programmes"],
  ["/admissions", "Admissions"], ["/faculty", "Faculty"], ["/management", "Management"],
  ["/gallery", "Gallery"], ["/achievements", "Achievements"], ["/contact", "Contact"],
];

export function SiteHeader() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const header = useRef<HTMLElement>(null);
  const menuToggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onPointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && !header.current?.contains(event.target)) setOpen(false);
    };
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        menuToggle.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 801px)");
    const onResize = () => { if (desktop.matches) setOpen(false); };
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    desktop.addEventListener("change", onResize);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
      desktop.removeEventListener("change", onResize);
    };
  }, [open]);

  return (
    <>
      <div className="topline">
        <div className="container toplineinner">
          <span>KARINGANAD · KOPPAM · KERALA, INDIA</span>
          <span className="toplinearabic" lang="ar" dir="rtl">أَهْلًا وَسَهْلًا</span>
          <span>A JOURNEY WITH THE HOLY QURAN</span>
        </div>
      </div>
      <header className="nav" ref={header}>
        <div className="container navinner">
          <a className="brand" href="/" aria-label="Darul Furqan home">
            <span className="brandmark brandmark-image" aria-hidden="true"><img src="/images/darul-furqan-brand-logo.webp" alt="" width={240} height={300} decoding="async"/></span>
            <span className="brandname">Darul Furqan<small>Hifz &amp; Thajveed Academy</small></span>
          </a>
          <button ref={menuToggle} className="menu-toggle" type="button" aria-label={open ? "Close navigation" : "Open navigation"} aria-expanded={open} aria-controls="academy-main-navigation" onClick={() => setOpen(value => !value)}>
            <span aria-hidden="true">{open ? "×" : "☰"}</span>
            <span className="menu-toggle-label">{open ? "CLOSE" : "MENU"}</span>
          </button>
          <nav id="academy-main-navigation" className={open ? "navlinks navlinks-open" : "navlinks"} aria-label="Main navigation">
            {links.map(([href,label]) => <a key={href} href={href} aria-current={pathname===href ? "page" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
            <a className="mobile-nav-enquiry" href="https://wa.me/919946878029" target="_blank" rel="noopener noreferrer" onClick={() => setOpen(false)}>Enquire on WhatsApp <span aria-hidden="true">↗</span></a>
          </nav>
          <a className="btn navcta" href="https://wa.me/919946878029" target="_blank" rel="noreferrer">ENQUIRE NOW <span className="button-arrow" aria-hidden="true">↗</span></a>
        </div>
      </header>
    </>
  );
}

export function FooterNavigation() {
  return (
    <nav className="footer-nav" aria-label="Footer navigation">
      <h3>Explore</h3>
      <ul className="footer-nav-list">
        {links.map(([href,label]) => <li key={href}><a href={href}>{label}</a></li>)}
      </ul>
    </nav>
  );
}

export function SiteFooter() {
  return <footer className="footer"><div className="container"><div className="footergrid"><div><a className="brand" href="/"><span className="brandmark brandmark-image" aria-hidden="true"><img src="/images/darul-furqan-brand-logo.webp" alt="" width={240} height={300} decoding="async"/></span><span className="brandname">Darul Furqan<small>Hifz &amp; Thajveed Academy</small></span></a><p className="footer-intro">Nurturing a generation connected to the Holy Quran through memorisation, Tajweed and education.</p></div><FooterNavigation/><div><h3>Contact</h3><p>Karinganad, Koppam, Kerala, India</p><p><a href="https://www.google.com/maps/search/?api=1&query=Karinganad%2C+Koppam%2C+Palakkad%2C+Kerala%2C+India" target="_blank" rel="noreferrer">VIEW LOCATION ON GOOGLE MAPS <span className="button-arrow" aria-hidden="true">↗</span></a></p><p><a href="tel:+919946878029">+91 99468 78029</a></p><p><a href="tel:+917306016691">+91 73060 16691</a></p><p><a href="https://wa.me/919946878029" target="_blank" rel="noreferrer">WhatsApp enquiries <span className="button-arrow" aria-hidden="true">↗</span></a></p></div></div><div className="footer-dua" lang="ar" dir="rtl">رَبِّ زِدْنِي عِلْمًا</div><div className="copyright"><span>© 2026 Darul Furqan Hifz and Thajveed Academy</span><span>Rooted in the Quran. Refined through Tajweed.</span></div></div></footer>;
}

export function PageHero({eyebrow,title,subtitle}:{eyebrow:string;title:string;subtitle:string}) {
 return <section className="page-hero"><div className="container page-hero-layout"><div className="page-hero-copy"><div className="eyebrow"><span/> {eyebrow}</div><h1>{title}</h1><p>{subtitle}</p></div><div className="page-hero-visual"><div className="page-hero-motif" aria-hidden="true"><span/><span/><span/></div><div className="page-hero-plaque"><i aria-hidden="true"/><div className="page-hero-arabic" lang="ar" dir="rtl">وَرَتِّلِ الْقُرْآنَ تَرْتِيلًا</div><i aria-hidden="true"/></div></div></div></section>;
}

type PageTheme = "about" | "programmes" | "admissions" | "faculty" | "management" | "gallery" | "achievements" | "contact";

export function PageLayout({children, theme}:{children:React.ReactNode;theme:PageTheme}) {
 return <><SiteHeader/><BackButton/><main className={"academy-inner-page page-"+theme}>{children}</main><SiteFooter/></>;
}

export function AdmissionEnquiryForm() {
 const [name,setName]=useState(""); const [age,setAge]=useState(""); const [school,setSchool]=useState(""); const [phone,setPhone]=useState(""); const [message,setMessage]=useState("");
 function submit(e:React.FormEvent<HTMLFormElement>){e.preventDefault();const body=["Assalamu Alaikum. I would like to enquire about admission at Darul Furqan Hifz and Thajveed Academy.","Student name: "+name,"Current class: "+school,"Age: "+age,"Parent/guardian phone: "+phone,"Additional information: "+message].join("\n");window.open("https://wa.me/919946878029?text="+encodeURIComponent(body),"_blank","noopener,noreferrer");}
 return <form className="admission-form" onSubmit={submit}><label>Student's full name<input required value={name} onChange={e=>setName(e.target.value)} placeholder="Enter student name"/></label><label>Current class<input required value={school} onChange={e=>setSchool(e.target.value)} placeholder="e.g. Completed Standard 4"/></label><label>Student's age<input required value={age} onChange={e=>setAge(e.target.value)} placeholder="Age"/></label><label>Parent / guardian phone<input required type="tel" value={phone} onChange={e=>setPhone(e.target.value)} placeholder="Contact number"/></label><label className="form-wide">Additional information<textarea value={message} onChange={e=>setMessage(e.target.value)} rows={3} placeholder="Any question or details (optional)"/></label><button className="btn form-wide" type="submit">SEND ADMISSION ENQUIRY ON WHATSAPP <span className="button-arrow" aria-hidden="true">↗</span></button><small className="form-wide">Your details will be prepared as a WhatsApp message to the academy. You can review and send it in WhatsApp.</small></form>;
}
