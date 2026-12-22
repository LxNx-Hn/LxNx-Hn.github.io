import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import { resolve } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

import { otherProjects, projects } from "../data/projects.js";

const root = resolve(fileURLToPath(new URL("..", import.meta.url)));
const read = (path) => readFile(resolve(root, path), "utf8");
const exists = (path) => stat(resolve(root, path)).then(() => true, () => false);
const byTitle = (title) => [...projects, ...otherProjects].find((project) => project.title === title);

const verifiedRepositories = new Set([
  "https://github.com/Lunar-KiKi/KT-10",
  "https://github.com/Lunar-KiKi/M_RAG",
  "https://github.com/Lunar-KiKi/AI_FinalTerm",
  "https://github.com/Lunar-KiKi/chatbot-with-kt-dgucenter",
  "https://github.com/lh7721004/Hot-s-Pod",
  "https://github.com/Lunar-KiKi/kb-apartment-price-forecast",
  "https://github.com/Lunar-KiKi/tmdb-multimodal-genre-classification",
  "https://github.com/Lunar-KiKi/DataScience_3-1",
  "https://github.com/Lunar-KiKi/gan-vfls-stability",
]);

test("project data stays inside the verified public repository set", () => {
  const all = [...projects, ...otherProjects];
  assert.equal(projects.length, 3);
  assert.equal(otherProjects.length, 6);
  assert.deepEqual(new Set(all.map((project) => project.repo)), verifiedRepositories);
  assert.equal(new Set(all.map((project) => project.slug)).size, all.length);

  const commitUrls = new Set();
  for (const project of projects) {
    assert.ok(Array.isArray(project.meta) && project.meta.length >= 1);
    assert.ok(project.title && project.tagline && project.intro && project.headline && project.slug);
    assert.ok(project.built.length >= 3 && project.built.length <= 4);
    assert.ok(project.stack.length >= 3);
    assert.ok(project.commits.length >= 3 && project.commits.length <= 4);
    assert.ok(project.notes.length >= 2 && project.notes.length <= 3);

    for (const note of project.notes) {
      assert.ok(note.title && note.text, `${project.title}: note needs title and text`);
      assert.ok(note.link?.url.startsWith(`${project.repo}/`), `${project.title}: note link must point to its repository`);
    }

    for (const commit of project.commits) {
      assert.match(commit.sha, /^[0-9a-f]{7}$/);
      assert.ok(commit.url.startsWith(`${project.repo}/commit/${commit.sha}`));
      assert.match(commit.url, /\/commit\/[0-9a-f]{40}$/);
      assert.equal(commitUrls.has(commit.url), false, `duplicate commit URL: ${commit.url}`);
      commitUrls.add(commit.url);
    }

    const repoName = project.repo.split("/").pop();
    for (const item of project.media?.items || []) {
      assert.match(item.src, /^\.\/assets\/projects\/[a-z0-9-]+\.webp$/);
      assert.ok(item.source.startsWith(`https://raw.githubusercontent.com/Lunar-KiKi/${repoName}/`), `${project.title}: image source outside its repository`);
      assert.ok(item.alt && item.caption);
    }
  }

  for (const project of otherProjects) {
    assert.ok(Array.isArray(project.meta) && project.meta.length >= 1);
    assert.ok(project.title && project.tagline && project.slug);
    assert.ok(project.results.length >= 2 && project.results.length <= 3);
    assert.ok(project.stack.length >= 3);
  }
});

test("document keeps the six-section structure and contact", async () => {
  const html = await read("index.html");
  const requiredElements = ["<header", "<nav", "<main", "<section", "<footer"];
  const requiredIds = ["top", "projects", "experience", "other-work", "ai-workflow", "stack", "contact"];

  assert.match(html, /<html lang="ko">/);
  for (const element of requiredElements) assert.ok(html.includes(element), `missing ${element}`);
  for (const id of requiredIds) assert.ok(html.includes(`id="${id}"`), `missing section #${id}`);
  for (const id of ["selected-work", "rag-journey", "approach"]) {
    assert.equal(html.includes(`id="${id}"`), false, `retired section remains: #${id}`);
  }
  for (const label of ["프로젝트", "AI 활용", "이력", "연락처"]) {
    assert.ok(html.includes(`">${label}</a>`), `missing nav label: ${label}`);
  }
  assert.ok(html.includes("AI Engineer"));
  assert.ok(html.includes("mailto:lxnx.kiki@gmail.com"));
  assert.ok(html.includes('data-copy-email="lxnx.kiki@gmail.com"'));
  assert.equal(html.includes("AI Archive"), false);
  assert.equal(html.includes("/notes/"), false);
  assert.equal(html.includes("\uFFFD"), false);
});

test("sections appear in the planned order", async () => {
  const html = await read("index.html");
  const order = ["top", "projects", "ai-workflow", "experience", "other-work", "stack", "contact"]
    .map((id) => html.indexOf(`id="${id}"`));
  for (let index = 1; index < order.length; index += 1) {
    assert.ok(order[index] > order[index - 1], "sections are out of order");
  }
});

test("project renderer shows results first and decisions in the open", async () => {
  const script = await read("script.js");
  const renderer = script.slice(script.indexOf("const renderProject"), script.indexOf("const renderOtherProject"));
  const template = renderer.slice(renderer.indexOf("return `"));
  const labels = ["저장소", "<span>결과</span>", "맡은 일", "${results}", "기술", "주요 결정", "관련 커밋"];
  let previous = -1;
  for (const label of labels) {
    const current = template.indexOf(label, previous + 1);
    assert.ok(current > previous, `wrong or missing project section order: ${label}`);
    previous = current;
  }

  assert.ok(script.includes('class="decision-list"'));
  assert.equal(script.includes("<details"), false, "decisions should not be hidden behind a toggle");
  assert.equal(script.includes("작업 기록"), false);
  assert.ok(script.includes("project-intro project-intro-main"));
  assert.ok(script.includes('class="project-tagline"'));
  assert.ok(script.includes("project.meta.map") || script.includes("meta.map"));
  assert.ok(script.includes("renderOtherProject"));
  assert.equal(script.includes("\uFFFD"), false);
});

test("headline numbers match the verified project results", () => {
  assert.equal(
    byTitle("동넷").headline,
    "출발·도착 380쌍, 경로 1,137개로 프로필 6개 XGBRanker를 학습해 추천 API에 연결",
  );
  assert.ok(byTitle("동넷").results.includes("NDCG@3 0.922~0.966. 쌍마다 후보가 약 3개라 무작위 순서도 0.862~0.874가 나오는 지표"));
  assert.ok(byTitle("Cube-RAG").results.some((line) => line.includes("+0.080 (95% CI +0.012~+0.151, Holm 보정 p=0.021)")));
  assert.equal(byTitle("Cube-RAG").headline, "질문 60개 × 8조건 = 답변 480개, HyDE 적용 시 답변 관련성 0.683 → 0.763");
  assert.ok(byTitle("CODE BLUE").results.includes("1M 스텝 학습 892판 중 보스 처치 199판, 학습 마지막 100판 클리어율 80%"));
});

test("hero results box links each verified result to its project", async () => {
  const html = (await read("index.html")).replaceAll("&nbsp;", " ");
  for (const [anchor, text] of [
    ["project-cube-rag", "질문 60개 × 8조건, HyDE 적용 시 답변 관련성 0.683 → 0.763"],
    ["project-dongnet", "프로필 6개 XGBRanker를 경로 추천 API에 연결해 서비스 배포"],
    ["other-code-blue", "PPO 100만 스텝 학습, 마지막 100판 보스 클리어율 80%"],
  ]) {
    assert.ok(html.includes(`href="#${anchor}"`), `missing hero link: ${anchor}`);
    assert.ok(html.includes(text), `missing hero result: ${text}`);
  }
  const hero = html.slice(html.indexOf('class="hero-results"'), html.indexOf("</aside>"));
  assert.equal(hero.includes("NDCG"), false, "rubric-label NDCG stays in the project body only");
  assert.equal(html.includes('href="#project-code-blue"'), false);
  assert.ok(byTitle("동넷").results.includes("평가용 출발·도착 76쌍에서 경로 쌍의 순서를 맞힌 비율 0.707~0.834 (무작위 기대값 0.5, 현재 모델, 평가표 라벨 기준)"));
  assert.equal(JSON.stringify(byTitle("KB 아파트 매매가격지수 예측").results).includes("66.25"), false);
});

test("AI table shows three real cases with verified commit links", async () => {
  const html = await read("index.html");
  const rows = [...html.matchAll(/<tr data-ai-case="([^"]+)">([\s\S]*?)<\/tr>/g)];
  assert.deepEqual(rows.map((row) => row[1]), ["dongnet", "cube-rag", "code-blue"]);

  for (const header of ["프로젝트", "AI에 맡긴 일", "제가 확인하고 정한 것"]) {
    assert.ok(html.includes(`<th scope="col">${header}</th>`), `missing AI table column: ${header}`);
  }

  const featuredRepos = new Map([...projects, ...otherProjects].map((project) => [project.slug, project.repo]));
  for (const [, slug, body] of rows) {
    const links = [...body.matchAll(/href="(https:\/\/github\.com\/[^"]+)"/g)].map((match) => match[1]);
    assert.ok(links.length >= 1, `${slug}: AI case needs a commit link`);
    for (const url of links) {
      assert.match(url, /\/commit\/[0-9a-f]{40}$/);
      assert.ok(url.startsWith(`${featuredRepos.get(slug)}/commit/`), `${slug}: link outside its repository`);
    }
  }

  assert.equal(html.includes("191a8ea"), false);
  const actionLink = html.match(/<a [^>]*b198037186f605c8ff5af8a074965f25a2600279[^>]*>([^<]*)</);
  assert.ok(actionLink);
  assert.equal(actionLink[1].includes("Reward"), false);
  assert.equal(html.includes('aria-label="AI 활용 4단계"'), false);

  const [dongnetRow, cubeRow, codeBlueRow] = rows.map((row) => row[2]);
  assert.ok(dongnetRow.includes("36c50442683a78e62789fbc059e693764a54313a"), "Dongnet row links the LLM judge labels");
  assert.ok(dongnetRow.includes("학습 라벨 6,822개는 이 평가표로 계산 (LLM 점수는 라벨에 미사용)"));
  assert.ok(cubeRow.includes("95% 신뢰구간이 0을 포함"));
  assert.ok(cubeRow.includes("중간 실험"));
  assert.equal(cubeRow.includes("같은 하락이 나오지 않아"), false);
  assert.ok(codeBlueRow.includes("+104") && codeBlueRow.includes("+51"));
  assert.ok(html.includes("https://github.com/Lunar-KiKi/M_RAG/blob/main/AGENTS.md"));
});

test("other projects follow the planned order", () => {
  assert.deepEqual(otherProjects.map((project) => project.title), [
    "CODE BLUE",
    "GAN 학습 안정화 실험 (가설 기각)",
    "KB 아파트 매매가격지수 예측",
    "LoL 15분 데이터 승패 예측",
    "Hot's POD",
    "TMDb 멀티모달 장르 분류",
  ]);
  const kb = byTitle("KB 아파트 매매가격지수 예측");
  assert.equal(JSON.stringify(kb).includes("같은 walk-forward"), false);
});

test("social preview is a valid large landscape PNG", async () => {
  const imagePath = resolve(root, "assets/og.png");
  const image = await readFile(imagePath);
  const imageStat = await stat(imagePath);

  assert.ok(imageStat.size > 100_000);
  assert.equal(image.subarray(1, 4).toString("ascii"), "PNG");
  const width = image.readUInt32BE(16);
  const height = image.readUInt32BE(20);
  assert.ok(width >= 1200 && height >= 630, `${width}x${height} is too small`);
  assert.ok(width / height > 1.8 && width / height < 2.0, `${width}x${height} has the wrong aspect ratio`);
});

test("local build source references resolve", async () => {
  const html = await read("index.html");
  const build = await read("scripts/build.mjs");
  for (const project of projects) {
    for (const item of project.media.items) {
      const path = item.src.replace(/^\.\//, "");
      assert.ok(await exists(path), `missing local image: ${path}`);
      assert.ok(build.includes(`"${path}"`), `build does not copy ${path}`);
    }
  }
  for (const path of ["styles.css", "script.js", "assets/og.png", "assets/favicon.svg"]) {
    await stat(resolve(root, path));
    assert.ok(html.includes(path));
  }
  await stat(resolve(root, "data/projects.js"));
  assert.equal(await exists("assets/mrag-selected.svg"), false);
});

test("CODE BLUE is a short card that links its report and shows no game images", async () => {
  const codeBlue = byTitle("CODE BLUE");
  assert.equal(projects.some((project) => project.slug === "code-blue"), false);
  assert.deepEqual(codeBlue.meta, ["2026-1 인공지능 수업"]);
  assert.ok(codeBlue.links.some((item) => item.url.endsWith("/docs/rl_final/PPO_1M_CLEAR_FINAL_REPORT.md")));
  assert.equal(codeBlue.media, undefined);
  assert.equal(await exists("assets/projects/code-blue-boss.webp"), false);
  const html = await read("index.html");
  assert.ok(html.includes('href="#other-code-blue"'));
});

test("experience section records the verified timeline and technical leadership", async () => {
  const html = await read("index.html");
  for (const text of [
    "KT디지털인재장학생",
    "KT그룹희망나눔재단 · 2022.03–2026.12",
    "2025.08",
    "Project Leader · Technical Lead",
    "2026.06–08",
    "AI Team Lead",
    "동국대학교 WISE캠퍼스",
    "컴퓨터공학과 · 2021.03–2027.02",
    "2023.02–2024.08",
  ]) {
    assert.ok(html.includes(text), `missing experience text: ${text}`);
  }
  assert.ok(html.includes('<p class="content-label">활동</p>'), "scholarship is labeled as an activity");
  assert.equal(html.includes('<p class="content-label">경력</p>'), false);
});

test("contact works without requiring a configured mail client", async () => {
  const html = await read("index.html");
  const script = await read("script.js");

  assert.ok(html.includes('href="#contact">연락처</a>'));
  assert.ok(html.includes('data-copy-email="lxnx.kiki@gmail.com"'));
  assert.ok(script.includes("navigator.clipboard"));
  assert.ok(script.includes("fallbackCopyText"));
  assert.ok(script.includes('document.execCommand("copy")'));
});

test("retired startup RAG live demo is not exposed", async () => {
  const html = await read("index.html");
  const script = await read("script.js");
  const data = await read("data/projects.js");

  for (const source of [html, script, data]) {
    assert.equal(source.includes("dgu-chat-bot.netlify.app"), false);
    assert.equal(source.includes(">Live Demo<"), false);
  }
});

test("Dongnet states that its ranking score uses LLM-based labels, not user validation", () => {
  const dongnet = byTitle("동넷");
  const results = dongnet.results.join(" ");
  assert.ok(results.includes("LLM"));
  assert.ok(results.includes("평가표 기준"));
  assert.ok(results.includes("실제 사용자 검증 전"));
  assert.ok(dongnet.built.some((item) => item.includes("6,822")));
});

test("Dongnet presentation links to the verified Pages deployment", () => {
  const dongnet = byTitle("동넷");
  const presentation = dongnet.links.find((link) => link.label === "발표 화면 (2026.08.25 발표 당시)");
  assert.equal(presentation?.url, "https://lunar-kiki.github.io/KT-10/");
  assert.equal(dongnet.links.some((link) => link.url.includes("/tree/main/presentation")), false);
});

test("portfolio copy avoids defensive and machine-like phrasing", async () => {
  const html = await read("index.html");
  const data = await read("data/projects.js");
  const copy = `${html}\n${data}`;
  for (const phrase of [
    "보지 않았",
    "해석하지 않았",
    "쓰지 않고",
    "채우지 않고",
    "에서 끝내지 않고",
    "단순히",
    "candidate pool",
    "fresh training",
    "reward farming",
    "side effect",
    "root cause",
    "하게 됐습니다",
    "확인할 수 있습니다",
    "Case Study",
    "bootstrap",
    "구조를 바꿀 때마다",
    "패키지 정리",
    "원 논문 코드와 비교",
    "가 아니라",
    "정리 정책",
  ]) {
    assert.equal(copy.includes(phrase), false, `phrase remains: ${phrase}`);
  }
  const script = await read("script.js");
  const direct = `${copy}\n${script}`.match(/직접/g) || [];
  assert.equal(direct.length, 0, "직접 should not appear in the copy");
});

test("Cube-RAG is presented as a completed thesis with submitted documents", async () => {
  const html = await read("index.html");
  const cube = byTitle("Cube-RAG");
  const visibleHtml = html.replace(/https:\/\/[^"]+/g, "");

  assert.equal(visibleHtml.includes("M_RAG"), false);
  assert.equal(cube.slug, "cube-rag");
  assert.ok(html.includes('href="#project-cube-rag"'));
  assert.equal(cube.meta.includes("진행 중"), false);
  assert.ok(cube.tagline.includes("졸업논문 연구 프로젝트"));
  assert.ok(cube.headline.includes("480"));
  assert.ok(cube.links.some((link) => link.label === "졸업자격실험보고서 PDF"));
  assert.ok(cube.links.some((link) => link.label === "A1 포스터 PDF"));
  assert.ok(cube.media.items.every((item) => item.source.includes("/FINALDOCS/FIGURES/")));
  assert.ok(cube.commits.some((item) => item.sha === "f62b7ff" && item.label === "최종 논문·포스터 (질문 60개)"));
});

test("Dongnet explains the product before the ranking details and includes shade", () => {
  const dongnet = byTitle("동넷");
  assert.equal(dongnet.tagline, "이동취약자 맞춤 경로 추천 서비스");
  assert.ok(dongnet.intro.includes("시간대별 건물 그늘"));
  assert.ok(dongnet.built.some((item) => item.includes("VWorld 건물 정보와 태양 위치")));
  assert.equal(dongnet.media.layout, "portrait");
  assert.ok(dongnet.media.items.some((item) => item.source.endsWith("/presentation/public/app/kt-route-compare.png")));
  assert.ok(dongnet.media.items.some((item) => item.source.endsWith("/presentation/public/app/kt-route-detail.png")));
});

test("every portfolio project states what the project is before technical detail", () => {
  const expected = {
    "동넷": "맞춤 경로 추천 서비스",
    "Cube-RAG": "졸업논문 연구 프로젝트",
    "CODE BLUE": "게임 AI 프로젝트",
    "창업지원 RAG 챗봇": "RAG 챗봇 서비스",
    "Hot's POD": "검색 서비스",
    "KB 아파트 매매가격지수 예측": "시계열 예측 프로젝트",
    "TMDb 멀티모달 장르 분류": "멀티모달 분류 프로젝트",
    "LoL 15분 데이터 승패 예측": "데이터 분석 프로젝트",
    "GAN 학습 안정화 실험 (가설 기각)": "GAN 실험 프로젝트",
  };

  for (const project of [...projects, ...otherProjects]) {
    assert.ok(project.tagline.includes(expected[project.title]), `project identity is unclear: ${project.title}`);
  }
});

test("portfolio media uses verified unique source blobs", () => {
  const seen = new Map();
  for (const project of projects) {
    for (const item of project.media?.items || []) {
      assert.match(item.sourceSha || "", /^[a-f0-9]{40}$/, `missing verified source SHA: ${project.title} / ${item.caption}`);
      assert.equal(seen.get(item.sourceSha), undefined, `same source blob exposed twice: ${project.title} · ${item.caption}`);
      seen.set(item.sourceSha, `${project.title} · ${item.caption}`);
    }
  }
});

test("Dongnet no longer exposes the mislabeled shade screenshot alias", () => {
  const serialized = JSON.stringify(byTitle("동넷").media);
  assert.equal(serialized.includes("shade-overlay"), false);
  assert.equal(serialized.includes("docs/app/hero-app.webp"), false);
  assert.equal(serialized.includes("docs/app/route-detail.webp"), false);
});

test("README does not present a fabricated portfolio screenshot", async () => {
  const readme = await read("README.md");
  assert.equal(readme.includes("portfolio-preview.svg"), false);
});
