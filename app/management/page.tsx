import { createPageMetadata } from "../../lib/seo";

export const metadata = createPageMetadata({"title":"Academy Management & Leadership","description":"Meet the leadership and administration of Darul Furqan Hifz and Thajveed Academy in Karinganad, Koppam, Palakkad.","path":"/management","keywords":["Darul Furqan management","Islamic academy Koppam leadership"]});

import { PageHero, PageLayout } from "../components/site";

type LeadershipProfile = {
  name: string;
  role: string;
  photo?: string;
};

const roles: LeadershipProfile[] = [
  { name: "Hafiz Hishamul Burhan Azhari", role: "Chairman & Founder" },
  { name: "Hafiz Muhammed Amjad", role: "Director / Academic Director & Co-founder" },
  { name: "Hafiz Jamsheer Musliyar", role: "Manager" },
];

export default function Management() {
  return (
    <PageLayout theme="management">
      <PageHero eyebrow="ACADEMY LEADERSHIP" title="A shared commitment to Quranic education." subtitle="The people entrusted with guiding the academy's direction and administration." />
      <section className="page-section">
        <div className="container content-narrow management-directory">
          <div className="info-grid management-grid">
            {roles.map(({ name, role, photo }) => (
              <article className="management-card" key={name}>
                <div className="management-portrait">
                  {photo ? (
                    <img src={photo} alt={name} loading="lazy" decoding="async" width={400} height={300} />
                  ) : (
                    <div className="management-portrait-placeholder" role="img" aria-label={"Portrait placeholder for " + name}>
                      <span className="management-portrait-icon" aria-hidden="true" />
                      <span className="management-portrait-label">Photo pending</span>
                    </div>
                  )}
                </div>
                <div className="management-profile-copy">
                  <h2>{name}</h2>
                  <p>{role}</p>
                </div>
              </article>
            ))}
          </div>
          <p className="notice">Leadership information is presented from the details supplied by the academy and should be reviewed by the Director before public launch.</p>
        </div>
      </section>
    </PageLayout>
  );
}
