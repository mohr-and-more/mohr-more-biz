import type { Metadata } from "next";
import { SITE } from "@/data/services";

const PAGE_URL = `${SITE.url}/en/legal`;

export const metadata: Metadata = {
  title: "Legal Notice",
  description:
    "Legal notice and required disclosures for MOHR & MORE Business in accordance with German law.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      de: `${SITE.url}/impressum`,
      en: PAGE_URL,
      "x-default": `${SITE.url}/impressum`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE.name,
    title: "Legal Notice",
    description: "Legal notice and required disclosures for MOHR & MORE Business.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export default function Page() {
  return (
    <main id="main" className="stage-subpage">
      <div className="mm-container mm-container--narrow">
        {/* Header */}
        <header className="stage-subpage__head">
          <p className="stage-kicker">
            Legal
          </p>
          <h1 className="stage-subpage__title">
            Legal Notice
          </h1>
          <p className="stage-lead">
            Information according to § 5 TMG (German Teleservices Act)
          </p>
        </header>

        {/* Content */}
        <div className="stage-subpage__body">
          {/* Responsible Party */}
          <section>
            <h2>Responsible Party</h2>
            <div className="stage-glass stage-card">
              <p className="stage-subpage__fact">MOHR & MORE Business</p>
              <p>
                Gunnar Mohr & Gregor Mohr<br />
                Managing Directors
              </p>
              <div className="stage-subpage__lines">
                <p>Cologne, Germany</p>
              </div>
            </div>
          </section>

          {/* Contact */}
          <section>
            <h2>Contact</h2>
            <div className="stage-glass stage-card">
              <div className="stage-subpage__lines">
                <p>
                  <strong>Email:</strong>{" "}
                  <a href="mailto:info@mohr-more.biz">
                    info@mohr-more.biz
                  </a>
                </p>
                <p>
                  <strong>Website:</strong>{" "}
                  <a href="https://mohr-more.biz">
                    https://mohr-more.biz
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* Liability for Content */}
          <section>
            <h2>Liability for Content</h2>
            <div className="stage-subpage__text">
              <p>
                The contents of our pages have been created with the utmost care. 
                However, we cannot guarantee the accuracy, completeness, or timeliness 
                of the content. As a service provider, we are responsible for our 
                own content on these pages in accordance with § 7 para. 1 of the 
                German Teleservices Act (TMG).
              </p>
              <p>
                According to §§ 8 to 10 TMG, we are not obligated to monitor 
                transmitted or stored third-party information or to investigate 
                circumstances that indicate illegal activity.
              </p>
              <p>
                Obligations to remove or block the use of information under general 
                law remain unaffected. Liability in this regard is only possible 
                from the moment of knowledge of a specific legal violation. Upon 
                becoming aware of such violations, we will remove the content 
                immediately.
              </p>
            </div>
          </section>

          {/* Liability for Links */}
          <section>
            <h2>Liability for Links</h2>
            <div className="stage-subpage__text">
              <p>
                Our offer contains links to external websites of third parties, 
                the contents of which are beyond our control. We cannot assume 
                any responsibility for these external contents. The respective 
                provider or operator of the linked pages is always responsible 
                for their content.
              </p>
              <p>
                The linked pages were checked for possible legal violations at 
                the time of linking. Illegal content was not recognizable at 
                the time of linking.
              </p>
              <p>
                Permanent control of the linked pages is not reasonable without 
                concrete evidence of a legal violation. Upon becoming aware of 
                such violations, we will remove the respective links immediately.
              </p>
            </div>
          </section>

          {/* Copyright */}
          <section>
            <h2>Copyright</h2>
            <div className="stage-subpage__text">
              <p>
                The content and works created by the site operator on these pages 
                are subject to German copyright law. Duplication, processing, 
                distribution, or any form of commercialization of such material 
                beyond the scope of copyright law shall require the prior written 
                consent of the respective author or creator.
              </p>
              <p>
                Where the content on this site was not created by the operator, 
                the copyrights of third parties are observed. In particular, 
                third-party content is identified as such. Should you nevertheless 
                become aware of a copyright infringement, please notify us 
                accordingly.
              </p>
              <p>
                Upon becoming aware of legal violations, we will remove such 
                content immediately.
              </p>
            </div>
          </section>

          {/* Dispute Resolution */}
          <section>
            <h2>Online Dispute Resolution</h2>
            <div className="stage-subpage__text">
              <p>
                The European Commission provides a platform for online dispute 
                resolution (OS):{" "}
                <a 
                  href="https://ec.europa.eu/consumers/odr/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                 
                >
                  https://ec.europa.eu/consumers/odr/
                </a>
              </p>
              <p>
                Our email address can be found in the legal notice above.
              </p>
              <p>
                We are not prepared or obligated to participate in dispute 
                resolution proceedings before a consumer arbitration board.
              </p>
            </div>
          </section>
        </div>

        {/* Footer navigation */}
        <div className="stage-subpage__footer">
          <a 
            href="/en/privacy" 
           
          >
            → Privacy Policy
          </a>
          <a 
            href="/en" 
           
          >
            → English Homepage
          </a>
        </div>
      </div>
    </main>
  );
}
