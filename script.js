import { otherProjects, projects } from "./data/projects.js";

const projectList = document.querySelector("[data-project-list]");
const otherProjectList = document.querySelector("[data-other-project-list]");
const externalLinkAttributes = 'target="_blank" rel="noopener noreferrer"';

const keepTogether = (text) => text.replace(/ → /g, "\u00a0→\u00a0").replace(/약 (\d)/g, "약\u00a0$1");

const renderList = (items) => items.map((item) => `<li>${keepTogether(item)}</li>`).join("");

const renderMeta = (meta) =>
  `<p class="project-label project-meta">${meta.map((item) => `<span>${item}</span>`).join("")}</p>`;

const renderExternalLink = (link, className = "") =>
  `<a${className ? ` class="${className}"` : ""} href="${link.url}" ${externalLinkAttributes}>${link.label} <span aria-hidden="true">↗</span></a>`;

const renderMedia = (media) => {
  if (!media?.items?.length) return "";
  const items = media.items.map((item) => `
    <figure class="project-media-item">
      <a class="project-media-frame" href="${item.source}" ${externalLinkAttributes} aria-label="${item.caption} 원본 이미지 열기">
        <img src="${item.src}" alt="${item.alt}" loading="lazy" decoding="async" />
      </a>
      <figcaption>${item.caption}</figcaption>
    </figure>`).join("");

  return `
    <section class="project-media" aria-label="프로젝트 화면과 자료">
      <div class="project-media-grid${media.layout ? ` project-media-grid--${media.layout}` : ""}">${items}</div>
    </section>`;
};

const renderDecision = (note) => `
  <li class="decision-item">
    <strong>${note.title}</strong>
    <p>${keepTogether(note.text)}</p>
    ${note.link ? renderExternalLink({ ...note.link, label: `근거 ${note.link.label}` }, "decision-link") : ""}
  </li>`;

const renderProject = (project, index) => {
  const commits = project.commits.map((commit) => `
    <a class="commit-link" href="${commit.url}" ${externalLinkAttributes}>
      <span>${commit.label}</span><code>${commit.sha}</code><span aria-hidden="true">↗</span>
    </a>`).join("");

  const results = project.results?.length
    ? `
      <section class="project-results" aria-label="${project.resultsLabel || "세부 수치"}">
        <p class="content-label">${project.resultsLabel || "세부 수치"}</p>
        <ul class="result-list">${renderList(project.results)}</ul>
      </section>`
    : "";

  const links = project.links?.length
    ? `<div class="project-resource-links">${project.links.map((link) => renderExternalLink(link)).join("")}</div>`
    : "";

  return `
    <article class="project-chapter" id="project-${project.slug}" aria-labelledby="project-title-${index + 1}">
      <header class="project-header">
        <div class="project-heading-copy">
          ${renderMeta(project.meta)}
          <h3 id="project-title-${index + 1}">${project.title}</h3>
          <p class="project-tagline">${project.tagline}</p>
          <p class="project-intro project-intro-main">${project.intro}</p>
        </div>
        <a class="repo-link" href="${project.repo}" ${externalLinkAttributes}>저장소 <span aria-hidden="true">↗</span></a>
      </header>

      <p class="project-headline"><span>결과</span>${keepTogether(project.headline)}</p>

      <div class="project-main-grid">
        <section class="project-role" aria-label="맡은 일">
          <p class="content-label">맡은 일</p>
          <ul class="bullet-list">${renderList(project.built)}</ul>
        </section>
        <aside class="project-side" aria-label="수치와 기술">
          ${results}
          <section class="project-stack" aria-label="기술">
            <p class="content-label">기술</p>
            <p class="project-stack-line">${project.stack.join(" · ")}</p>
          </section>
        </aside>
      </div>

      ${renderMedia(project.media)}

      <section class="project-decisions" aria-label="주요 결정">
        <p class="content-label">주요 결정</p>
        <ul class="decision-list">${project.notes.map(renderDecision).join("")}</ul>
      </section>

      <footer class="project-footer">
        ${links}
        <p class="content-label">관련 커밋</p>
        <div class="commit-list" aria-label="관련 커밋">${commits}</div>
      </footer>
    </article>`;
};

const renderOtherProject = (project) => `
  <article class="other-card" id="other-${project.slug}">
    ${renderMeta(project.meta)}
    <h3>${project.title}</h3>
    <p class="project-tagline">${project.tagline}</p>
    <ul class="result-list other-result-list">${renderList(project.results)}</ul>
    <p class="other-stack">${project.stack.join(" · ")}</p>
    <div class="other-links">
      ${renderExternalLink({ label: "저장소", url: project.repo }, "other-link")}
      ${(project.links || []).map((link) => renderExternalLink(link, "other-link")).join("")}
    </div>
  </article>`;

if (projectList) {
  projectList.innerHTML = projects.map(renderProject).join("");
}

if (otherProjectList) {
  otherProjectList.innerHTML = otherProjects.map(renderOtherProject).join("");
}

const copyEmailButton = document.querySelector("[data-copy-email]");
const copyStatus = document.querySelector("[data-copy-status]");
const copyButtonLabel = "이메일 복사";

const fallbackCopyText = (text) => {
  const textarea = document.createElement("textarea");
  textarea.value = text;
  textarea.setAttribute("readonly", "");
  textarea.style.position = "fixed";
  textarea.style.opacity = "0";
  document.body.appendChild(textarea);
  textarea.select();
  const copied = document.execCommand("copy");
  textarea.remove();
  return copied;
};

if (copyEmailButton) {
  copyEmailButton.addEventListener("click", async () => {
    const email = copyEmailButton.dataset.copyEmail;
    let copied = false;

    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(email);
        copied = true;
      } else {
        copied = fallbackCopyText(email);
      }
    } catch {
      copied = fallbackCopyText(email);
    }

    copyEmailButton.textContent = copied ? "복사했습니다" : "복사 실패";
    if (copyStatus) {
      copyStatus.textContent = copied
        ? "이메일 주소를 복사했습니다."
        : `복사하지 못했습니다. ${email} 주소를 복사해 주세요.`;
    }

    window.setTimeout(() => {
      copyEmailButton.textContent = copyButtonLabel;
    }, 1800);
  });
}
