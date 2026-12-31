import type { Metadata } from "next";
import { SITE } from "@/data/services";

const PAGE_URL = `${SITE.url}/en/privacy`;

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy policy for MOHR & MORE Business. Information according to GDPR regarding the processing of personal data.",
  alternates: {
    canonical: PAGE_URL,
    languages: {
      de: `${SITE.url}/datenschutz`,
      en: PAGE_URL,
      "x-default": `${SITE.url}/datenschutz`,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: PAGE_URL,
    siteName: SITE.name,
    title: "Privacy Policy",
    description: "Privacy policy for MOHR & MORE Business.",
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
            Privacy Policy
          </h1>
          <p className="stage-lead">
            Information according to GDPR regarding the processing of personal data
          </p>
          <p className="stage-subpage__note">
            Last updated: July 2026
          </p>
        </header>

        {/* Content */}
        <div className="stage-subpage__body">
          {/* Table of Contents */}
          <nav
            className="stage-glass stage-card stage-subpage__toc"
            aria-labelledby="subpage-toc-title"
          >
            <h2 id="subpage-toc-title">Table of Contents</h2>
            <ol>
              <li><a href="#responsible">1. Controller</a></li>
              <li><a href="#contact">2. Contact for Data Protection</a></li>
              <li><a href="#processing">3. Data Processing on This Website</a></li>
              <li><a href="#form">4. Contact Form</a></li>
              <li><a href="#cookies">5. Cookies</a></li>
              <li><a href="#analytics">6. Analytics</a></li>
              <li><a href="#social">7. Social Media</a></li>
              <li><a href="#rights">8. Your Rights</a></li>
              <li><a href="#changes">9. Changes to This Privacy Policy</a></li>
            </ol>
          </nav>

          {/* 1. Controller */}
          <section id="responsible">
            <h2>1. Controller</h2>
            <div className="stage-glass stage-card">
              <p className="stage-subpage__fact">MOHR & MORE Business</p>
              <p>
                Gunnar Mohr & Gregor Mohr<br />
                Managing Directors
              </p>
              <div className="stage-subpage__lines">
                <p>Cologne, Germany</p>
                <p>
                  Email:{" "}
                  <a href="mailto:info@mohr-more.biz">
                    info@mohr-more.biz
                  </a>
                </p>
              </div>
            </div>
          </section>

          {/* 2. Contact for Data Protection */}
          <section id="contact">
            <h2>2. Contact for Data Protection</h2>
            <div className="stage-subpage__text">
              <p>
                Since we are not required to designate a data protection officer 
                under Art. 37 GDPR, data protection inquiries are handled directly 
                through the contact details listed above.
              </p>
              <p>
                For general questions about data protection or the processing of 
                your personal data, you can contact us at any time:
              </p>
              <p>
                <a href="mailto:info@mohr-more.biz">
                  info@mohr-more.biz
                </a>
              </p>
            </div>
          </section>

          {/* 3. Data Processing on This Website */}
          <section id="processing">
            <h2>3. Data Processing on This Website</h2>
            <div className="stage-subpage__text">
              <div>
                <h3>3.1 Collection and Processing of Access Data</h3>
                <p>
                  Every time you visit our website, information is automatically 
                  collected by our web server (hosting provider). These server log 
                  files contain:
                </p>
                <ul>
                  <li>Browser type and browser version</li>
                  <li>Operating system used</li>
                  <li>Referrer URL (the previously visited page)</li>
                  <li>Subpages accessed via the accessing system</li>
                  <li>Hostname of the accessing computer (IP address anonymized)</li>
                  <li>Time of the server request</li>
                </ul>
                <p>
                  This data is not combined with other data sources and is used 
                  exclusively for statistical evaluations and the technical 
                  optimization of our website.
                </p>
              </div>

              <div>
                <h3>3.2 Legal Basis</h3>
                <p>
                  Processing is carried out on the basis of Art. 6(1)(f) GDPR 
                  (legitimate interest in the technically flawless and optimized 
                  provision of the online service).
                </p>
              </div>
            </div>
          </section>

          {/* 4. Contact Form */}
          <section id="form">
            <h2>4. Contact Form</h2>
            <div className="stage-subpage__text">
              <p>
                If you contact us via the contact form, the data you provide 
                (name, email address, message) will be stored and processed for 
                the purpose of handling your inquiry.
              </p>
              <p>
                The data you enter in the form remains with us until you request 
                deletion, revoke your consent for storage, or the purpose for 
                data storage no longer applies (e.g., after your request has been 
                fully processed).
              </p>
              <p>
                <strong>Legal Basis:</strong> Art. 6(1)(a) 
                GDPR (consent), when you contact us via the form.
              </p>
            </div>
          </section>

          {/* 5. Cookies */}
          <section id="cookies">
            <h2>5. Cookies</h2>
            <div className="stage-subpage__text">
              <p>
                Our website uses so-called "cookies". Cookies are small text files 
                that are stored on your device and do not cause damage. They serve 
                to make our offering more user-friendly, effective, and secure.
              </p>
              
              <div className="stage-glass stage-card">
                <h3>5.1 Necessary Cookies</h3>
                <p>
                  These cookies are technically required for the operation of the 
                  website and are set to ensure basic functionality and security. 
                  They cannot be disabled.
                </p>
                <p className="stage-subpage__note">
                  Legal Basis: Art. 6(1)(f) GDPR (legitimate interest)
                </p>
              </div>

              <div className="stage-glass stage-card">
                <h3>5.2 Consent Management</h3>
                <p>
                  We use a consent management tool (Klaro) to obtain and document 
                  your consent for the use of non-necessary cookies. When visiting 
                  our website, you will be informed about this tool and can set your 
                  cookie preferences individually.
                </p>
                <p className="stage-subpage__note">
                  Legal Basis: Art. 6(1)(c) GDPR (legal obligation)
                </p>
              </div>

              <p>
                You can change your cookie preferences at any time via the link 
                at the bottom of the page.
              </p>
            </div>
          </section>

          {/* 6. Analytics */}
          <section id="analytics">
            <h2>6. Analytics</h2>
            <div className="stage-subpage__text">
              <p>
                We currently do not use any tracking or analytics services (such as 
                Google Analytics, Matomo, etc.) on this website. If we implement 
                analytics tools in the future, we will inform you accordingly and 
                obtain your consent.
              </p>
            </div>
          </section>

          {/* 7. Social Media */}
          <section id="social">
            <h2>7. Social Media</h2>
            <div className="stage-subpage__text">
              <p>
                On our website, you will find links to our profiles on social 
                networks (LinkedIn). No automatic data exchange with these services 
                takes place as long as you do not click on a link.
              </p>
              <p>
                If you follow a link to LinkedIn, LinkedIn's privacy policy applies. 
                Please inform yourself about data handling on the respective platform:
              </p>
              <ul>
                <li>
                  <a href="https://www.linkedin.com/legal/privacy-policy" target="_blank" rel="noopener noreferrer">
                    LinkedIn Privacy Policy
                  </a>
                </li>
              </ul>
            </div>
          </section>

          {/* 8. Your Rights */}
          <section id="rights">
            <h2>8. Your Rights</h2>
            <div className="stage-subpage__text">
              <p>
                You have the following rights regarding your personal data:
              </p>
              <ul>
                <li>
                  <strong>Right of Access</strong> (Art. 15 GDPR): 
                  You can request confirmation as to whether and which personal data 
                  we process about you.
                </li>
                <li>
                  <strong>Right to Rectification</strong> (Art. 16 GDPR): 
                  You can request the correction of inaccurate or completion of incomplete 
                  data.
                </li>
                <li>
                  <strong>Right to Erasure</strong> (Art. 17 GDPR): 
                  You can request the erasure of your data under certain conditions.
                </li>
                <li>
                  <strong>Right to Restriction</strong> (Art. 18 GDPR): 
                  You can request the restriction of processing under certain conditions.
                </li>
                <li>
                  <strong>Right to Data Portability</strong> (Art. 20 GDPR): 
                  You can request to receive your data in a structured, commonly used format.
                </li>
                <li>
                  <strong>Right to Object</strong> (Art. 21 GDPR): 
                  You can object to the processing of your data.
                </li>
                <li>
                  <strong>Right to Lodge a Complaint</strong> (Art. 77 GDPR): 
                  You have the right to lodge a complaint with a data protection supervisory authority.
                </li>
              </ul>
              <p>
                <strong>Competent Supervisory Authority:</strong><br />
                Landesbeauftragte für Datenschutz Nordrhein-Westfalen<br />
                (State Commissioner for Data Protection North Rhine-Westphalia)<br />
                Postfach 20 04 44, 40102 Düsseldorf, Germany<br />
                Phone: +49 211 38424-0<br />
                Email: info@ldi.nrw.de
              </p>
            </div>
          </section>

          {/* 9. Changes */}
          <section id="changes">
            <h2>9. Changes to This Privacy Policy</h2>
            <div className="stage-subpage__text">
              <p>
                We reserve the right to amend this privacy policy so that it always 
                complies with current legal requirements or to reflect changes to 
                our services in the privacy policy.
              </p>
              <p>
                The current privacy policy can always be found on this page with the 
                date marked as "Last updated".
              </p>
            </div>
          </section>
        </div>

        {/* Footer navigation */}
        <div className="stage-subpage__footer">
          <a 
            href="/en/legal" 
           
          >
            → Legal Notice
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
