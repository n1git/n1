import type { Project } from "./content";
import { SubSec } from "./Sub";
import { tr, type Lang } from "./i18n";

export default function Portfolio({ projects, lang = "id" }: { projects: Project[]; lang?: Lang }) {
  const t = (text: string) => tr(lang, text);
  return (
    <>
      {projects.map((project) => (
        <SubSec
          key={project.num}
          id={`proyek-${project.num}`}
          label={`${t("Proyek")} ${project.num}`}
          title={project.title}
        >
          <p className="sub-quote">&ldquo;{t(project.position)}&rdquo;</p>

          <div className="sub-cols">
            <div>
              <h3>{t("Masalah")}</h3>
              <p>{t(project.problem)}</p>
            </div>
            <div>
              <h3>{t("Solusi")}</h3>
              <p>{t(project.solution)}</p>
            </div>
          </div>

          {project.flow && <p className="case-flow">{t(project.flow)}</p>}

          <div className="case-lists">
            <div>
              <h3>{t("Fungsi")}</h3>
              <ul>
                {project.function.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3>{t("Dampak")}</h3>
              <ul>
                {project.impact.map((item) => (
                  <li key={item}>{t(item)}</li>
                ))}
              </ul>
            </div>
          </div>

          <div>
            <h3 className="sub-h3">{t("Yang dipelajari dan dibangun N⁻¹ Labs")}</h3>
            <p>{t(project.learned)}</p>
          </div>
        </SubSec>
      ))}
    </>
  );
}
