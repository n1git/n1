import Header from "../Header";
import Footer from "../Footer";
import { withBasePath } from "../base-path";
import { SubBack, SubHero, SubSec, Tag } from "../Sub";
import {
  identity,
  missionPillars,
  techDomains,
  journey,
  visionPoints,
  positioningFlow,
  llmStages,
  llmReasons,
  securityAreas,
  values,
  roadmapPhases,
  positioningCards,
} from "../content";
import { localePath, tr, type Lang } from "../i18n";

const ROADMAP_SUMMARY = roadmapPhases
  .map((phase) => `${phase.phase.replace(/^Phase \d+: /, "")} (${phase.year})`)
  .join(" → ");

const SECTIONS = [
  ["about", "Tentang"],
  ["philosophy", "Filosofi"],
  ["mission", "Misi"],
  ["technology", "Teknologi"],
  ["journey", "Perjalanan"],
  ["vision", "Visi"],
  ["llm", "LLM Indonesia"],
  ["national-security", "Keamanan nasional"],
  ["values", "Nilai"],
  ["roadmap", "Roadmap"],
  ["positioning", "Positioning"],
];

export default function VisiView({ lang }: { lang: Lang }) {
  const t = (text: string) => tr(lang, text);
  const more = t("Baca selengkapnya");

  return (
    <>
      <Header lang={lang} path="/visi" />

      <main className="sub" id="top">
        <div className="wrap">
          <SubBack lang={lang} />
          <SubHero
            tall
            label={t("Tentang kami")}
            title={t("Selalu satu langkah sebelum selesai")}
            lead={t(
              "N⁻¹ Labs adalah perusahaan teknologi asal Semarang, Jawa Tengah, yang berfokus pada Artificial Intelligence, AI Agent, software systems, automation, digital products, dan teknologi komputasi.",
            )}
          />

          <nav className="sub-toc" aria-label={t("Isi halaman")}>
            {SECTIONS.map(([id, label]) => (
              <a key={id} href={`#${id}`}>
                {t(label)}
              </a>
            ))}
          </nav>

          <SubSec id="about" label={t("Tentang")} title={t("Perusahaan yang membangun bertahap")}>
            <p>
              {t(
                "Didirikan pada 2 September 2026, N⁻¹ Labs hadir sebagai perusahaan yang membangun kapabilitasnya secara bertahap, bukan software house biasa: dimulai dari software engineering, menuju sistem bisnis dan automation, hingga akhirnya pada pengembangan AI Agent dan AI Infrastructure. Setiap proyek dirancang untuk memperkuat fondasi teknis menuju arah tersebut.",
              )}
            </p>
            <p>
              {t("Dalam jangka panjang, N⁻¹ Labs ingin menjadi")} <b>AI technology company</b>{" "}
              {t(
                "yang membangun teknologi AI-nya sendiri, termasuk ikut membantu Indonesia mengembangkan Large Language Model (LLM) secara mandiri.",
              )}
            </p>
            <dl className="sub-dl">
              {identity.map((row) => (
                <div key={row.label} style={{ display: "contents" }}>
                  <dt>{t(row.label)}</dt>
                  <dd>{t(row.value)}</dd>
                </div>
              ))}
            </dl>
            <ul className="sub-rows sub-rows--plain">
              <li>
                <h3>{t("Filosofi")}</h3>
                <p>{t("N⁻¹: selalu satu langkah sebelum selesai. Terus bergerak, tidak berhenti di versi sempurna.")}</p>
                <a className="sub-link" href="#philosophy">{more}</a>
              </li>
              <li>
                <h3>{t("Visi")}</h3>
                <p>Building Indonesia&apos;s Own AI Technology Capability.</p>
                <a className="sub-link" href="#vision">{more}</a>
              </li>
              <li>
                <h3>Roadmap</h3>
                <p>{ROADMAP_SUMMARY}</p>
                <a className="sub-link" href="#roadmap">{more}</a>
              </li>
            </ul>
          </SubSec>

          <SubSec id="philosophy" label={t("Filosofi")} title={t("N⁻¹: selalu satu langkah sebelum selesai")}>
            <p className="sub-lead">
              {t("Dalam matematika, N melambangkan bilangan penuh: hasil akhir, versi sempurna, titik selesai. Kami menamai diri")}{" "}
              <b>N⁻¹</b>{" "}
              {t(
                "karena percaya titik itu tidak pernah benar-benar sampai. Selalu ada satu hal yang kurang, satu hal yang bisa dibangun, diperbaiki, atau dikembangkan lagi.",
              )}
            </p>
            <p className="sub-eq">
              <span className="no">{t("N⁻¹ = Selesai.")}</span>
              <span className="yes">{t("N⁻¹ = Terus Bergerak.")}</span>
            </p>
            <p>{t("Dua penanda muncul berulang di sepanjang halaman ini:")}</p>
            <div className="sub-tags">
              <div>
                <Tag kind="existing" />
                <span className="sub-note">{t("apa yang sudah kami bangun dan pakai secara nyata")}</span>
              </div>
              <div>
                <Tag kind="vision" />
                <span className="sub-note">{t("satu langkah yang selalu menunggu di depan")}</span>
              </div>
            </div>
            <p>
              {t(
                "Kedua penanda itu mewakili N dan N⁻¹: apa yang telah tercapai, dan satu hal yang sengaja kami biarkan belum selesai, karena di situlah kerja berikutnya dimulai.",
              )}
            </p>
            <h3 className="sub-h3">{t("Buktinya")}</h3>
            <ul className="sub-rows">
              <li>
                <span className="n">01</span>
                <div>
                  <h3>{t("Journey yang berhenti di “Vision”")}</h3>
                  <p>
                    {t("Technology Journey sengaja berakhir di tahap yang masih berlabel Vision, karena tahap itu memang belum tercapai.")}{" "}
                    <a href="#journey">{t("Lihat perjalanan teknologi")}</a>
                  </p>
                </div>
              </li>
              <li>
                <span className="n">02</span>
                <div>
                  <h3>{t("Roadmap berakhir di horizon terbuka")}</h3>
                  <p>
                    {t("Development Roadmap berakhir di “2030+”, horizon terbuka yang tidak bisa dicoret selesai.")}{" "}
                    <a href="#roadmap">{t("Lihat roadmap")}</a>
                  </p>
                </div>
              </li>
              <li>
                <span className="n">03</span>
                <div>
                  <h3>{t("Enam proyek, enam fondasi")}</h3>
                  <p>
                    {t("Setiap proyek yang telah dibangun menjadi satu lapisan fondasi menuju kapabilitas berikutnya.")}{" "}
                    <a href={withBasePath(localePath(lang, "/portofolio"))}>{t("Lihat portofolio")}</a>
                  </p>
                </div>
              </li>
            </ul>
            <p className="sub-note">
              {t("Cara kerjanya: N⁻¹ hari ini, mendekati N esok, tanpa pernah benar-benar sampai.")}
            </p>
          </SubSec>

          <SubSec id="mission" label={t("Cara kami mewujudkannya")} title={t("Misi")}>
            <p className="sub-lead">
              {t("Misi N⁻¹ Labs disusun berdasarkan tujuh prinsip kerja: Develop, Integrate, Automate, Research, Build, Scale, dan Protect.")}
            </p>
            <ol className="sub-rows">
              {missionPillars.map((pillar) => {
                const [num, ...rest] = pillar.title.split(". ");
                return (
                  <li key={pillar.title}>
                    <span className="n">{num.padStart(2, "0")}</span>
                    <div>
                      <h3>{rest.join(". ")}</h3>
                      <p>{t(pillar.body)}</p>
                    </div>
                  </li>
                );
              })}
            </ol>
          </SubSec>

          <SubSec id="technology" label={t("Kapabilitas teknologi")} title={t("Fokus teknologi")}>
            <p className="sub-lead">
              {t("Kapabilitas N⁻¹ Labs dikelompokkan ke dalam enam domain teknologi, dari sistem yang telah dibangun hingga arah riset masa depan.")}
            </p>
            <div className="sub-cols">
              {techDomains.map((domain) => (
                <div key={domain.name}>
                  <h3>{domain.name}</h3>
                  {domain.vision && <Tag kind="vision" />}
                  <ul>
                    {domain.items.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </SubSec>

          <SubSec id="journey" label={t("Perjalanan kapabilitas")} title={t("Perjalanan teknologi")}>
            <p className="sub-lead">
              {t("Proyek-proyek N⁻¹ Labs adalah tahapan yang membangun kapabilitas perusahaan menuju teknologi AI berskala nasional.")}
            </p>
            <ol className="sub-rows">
              {journey.map((step, index) => (
                <li key={step.title}>
                  <span className="n">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>
                      {step.title} {step.vision ? <Tag kind="vision" /> : null}
                    </h3>
                    <p>{t(step.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="sub-note">
              {t("Delapan tahap ini sengaja berhenti di sebuah Vision, karena bagi N⁻¹ tidak ada garis akhir.")}
            </p>
          </SubSec>

          <SubSec id="vision" label={t("Arah perusahaan")} title={t("Visi")}>
            <p className="sub-quote">
              {t("“Membangun teknologi Artificial Intelligence Indonesia yang mandiri dan berdaulat, untuk kebutuhan masyarakat, industri, dan kepentingan strategis nasional.”")}
            </p>
            <p>
              {t("Visi ini menjadi arah jangka panjang N⁻¹ Labs, yang secara bertahap dijabarkan ke dalam beberapa fokus pengembangan:")}
            </p>
            <ul className="sub-rows sub-rows--plain">
              {visionPoints.map((point) => (
                <li key={point}>
                  <p>{t(point)}</p>
                </li>
              ))}
            </ul>
            <h3 className="sub-h3">{t("Positioning arah perusahaan")}</h3>
            <div className="sub-chain">
              {positioningFlow.map((step, index) => (
                <span key={step} style={{ display: "contents" }}>
                  <span>{step}</span>
                  {index < positioningFlow.length - 1 && <span className="arrow">→</span>}
                </span>
              ))}
            </div>
            <p className="sub-note">
              {t("N⁻¹ Labs memposisikan dirinya sebagai perusahaan yang membangun jenjang kapabilitas menuju teknologi AI berskala nasional, tidak hanya sebagai penyedia chatbot atau software development.")}
            </p>
            <h3 className="sub-h3">{t("Visi jangka panjang")}</h3>
            <Tag kind="vision" />
            <p className="sub-quote" style={{ marginTop: "var(--s-5)" }}>
              &ldquo;Today we build AI applications. Tomorrow we build AI infrastructure. Eventually, we
              aim to contribute to Indonesia&apos;s own AI foundation models.&rdquo;
            </p>
            <p>
              {t("N⁻¹ Labs saat ini fokus membangun AI Agent dan sistem berbasis AI untuk kebutuhan bisnis. Arah jangka panjang perusahaan mengarah pada kontribusi terhadap kapabilitas Indonesia dalam membangun teknologi AI-nya sendiri, termasuk Large Language Model (LLM).")}
            </p>
          </SubSec>

          <SubSec id="llm" label={t("Kedaulatan teknologi")} title={t("Membangun LLM Indonesia")}>
            <Tag kind="vision" />
            <p>
              {t("Salah satu tujuan jangka panjang N⁻¹ Labs adalah berkontribusi terhadap kemampuan Indonesia dalam membangun Large Language Model (LLM) sendiri, sebagai bagian dari kedaulatan teknologi bangsa di bidang kecerdasan buatan.")}
            </p>
            <p className="sub-callout">
              <b>{t("N⁻¹ Labs saat ini belum memiliki LLM sendiri.")}</b>{" "}
              {t("Kapabilitas yang dimiliki saat ini berada pada tahap membangun AI Agent dan aplikasi berbasis AI. Pengembangan menuju model engineering dan foundation model merupakan arah jangka panjang yang akan dibangun secara bertahap.")}
            </p>
            <h3 className="sub-h3">{t("Mengapa ini penting")}</h3>
            <ul className="sub-rows sub-rows--plain">
              {llmReasons.map((reason) => (
                <li key={reason}>
                  <p>{t(reason)}</p>
                </li>
              ))}
            </ul>
            <h3 className="sub-h3">{t("Tahapan menuju kemampuan LLM")}</h3>
            <ol className="sub-rows">
              {llmStages.map((stage, index) => (
                <li key={stage.title}>
                  <span className="n">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{stage.title.replace(/^\d+\.\s*/, "")}</h3>
                    <p>{t(stage.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </SubSec>

          <SubSec
            id="national-security"
            label={t("Kontribusi strategis")}
            title={t("Keamanan nasional dan teknologi pertahanan")}
          >
            <Tag kind="vision" />
            <p>
              {t("N⁻¹ Labs memiliki aspirasi jangka panjang untuk bekerja sama dengan institusi pemerintah, pertahanan, dan militer Indonesia dalam mengembangkan teknologi AI yang dapat mendukung kebutuhan strategis nasional, di antaranya:")}
            </p>
            <ul className="sub-cols" style={{ listStyle: "none", padding: 0 }}>
              {securityAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <p className="sub-quote">
              {t("“Mengembangkan teknologi AI untuk memperkuat technological capability Indonesia dalam menjaga keamanan dan kedaulatan negara.”")}
            </p>
            <p className="sub-callout">
              <b>{t("Catatan penting:")}</b>{" "}
              {t("N⁻¹ Labs bukan perusahaan militer, dan saat ini belum memiliki kerja sama resmi dengan institusi pertahanan atau militer mana pun. Bagian ini menggambarkan arah dan aspirasi jangka panjang perusahaan, bukan kemitraan yang sudah berjalan.")}
            </p>
          </SubSec>

          <SubSec id="values" label={t("Prinsip kerja")} title={t("Nilai perusahaan")}>
            <p className="sub-lead">
              {t("Tujuh prinsip yang menjaga filosofi N⁻¹ dalam setiap keputusan, termasuk keputusan untuk tidak pernah menyebut sebuah sistem “selesai”.")}
            </p>
            <ol className="sub-rows">
              {values.map((value, index) => (
                <li key={value.title}>
                  <span className="n">{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h3>{value.title}</h3>
                    <p>{t(value.body)}</p>
                  </div>
                </li>
              ))}
            </ol>
          </SubSec>

          <SubSec id="roadmap" label={t("Jalan ke depan")} title={t("Roadmap pengembangan")}>
            <p className="sub-note">
              {t("Roadmap berikut bersifat aspirasional: menggambarkan arah pengembangan, bukan janji atau kepastian waktu.")}
            </p>
            <div>
              {roadmapPhases.map((phase) => (
                <div className="sub-phase" key={phase.phase}>
                  <span className="yr">{phase.year}</span>
                  <div>
                    <h3>{phase.phase}</h3>
                    <ul>
                      {phase.items.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
            <p className="sub-note">
              {t("Fase terakhir berhenti di “2030+”, horizon yang bergeser selama kami terus membangun.")}
            </p>
          </SubSec>

          <SubSec id="positioning" label={t("Cara kami diposisikan")} title={t("Positioning perusahaan")}>
            <p className="sub-quote">
              &ldquo;An Indonesian AI Technology Company Building Intelligent Systems for Business,
              Industry, and the Future of National Technology.&rdquo;
            </p>
            <p>{t("Positioning intinya sama untuk semua audiens; penekanannya berbeda:")}</p>
            <div className="sub-cols">
              {positioningCards.map((card, index) => (
                <div key={card.title} className={index === positioningCards.length - 1 ? "wide" : undefined}>
                  <h3>{card.title}</h3>
                  <p>{t(card.body)}</p>
                </div>
              ))}
            </div>
          </SubSec>
        </div>
      </main>

      <Footer lang={lang} />
    </>
  );
}
