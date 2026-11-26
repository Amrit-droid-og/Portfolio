import type { Metadata } from 'next';
import projectsData from '@/data/projects.json';
import ResumeActions from '@/components/ResumeActions';
import './resume.css';

export const metadata: Metadata = {
  title: 'Amrit — Resume',
  description:
    'ATS-friendly resume of Amrit Prasad Panda — Frontend Engineer & Full-Stack Web Developer.',
};

export default function ResumePage() {
  const siteUrl = (
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : 'http://localhost:3000')
  ).replace(/\/+$/, '');

  return (
    <div className="resume-page-wrapper">
      <ResumeActions />

      <main className="resume-document">
        <header>
          <h1>Amrit Prasad Panda</h1>
          <p className="subtitle">Frontend Engineer &amp; Full-Stack Web Developer</p>
          <p className="contact-line">
            <a href="mailto:amritprasadpanda@gmail.com">amritprasadpanda@gmail.com</a>
            {' | '}
            <a href="tel:7008863071">7008863071</a>
            {' | '}
            Chandigarh, India
            {' | '}
            GitHub:{' '}
            <a href="https://github.com/Amrit-droid-og">github.com/Amrit-droid-og</a>
            {' | '}
            Portfolio: {siteUrl}
          </p>
        </header>

        <section aria-labelledby="summary-heading">
          <h2 id="summary-heading">Professional Summary</h2>
          <p>
            Creative Technologist &amp; Full-Stack Developer focused on WebGL and 3D web graphics,
            voxel game engines, cloud systems with Firebase, and the Android ecosystem. Currently
            architecting BlockCraft and LinkDrop.io, pushing browser boundaries to rival native
            performance through elegant engineering using Three.js, React, Firebase, Node.js, Vite,
            and Tailwind CSS.
          </p>
        </section>

        <section aria-labelledby="skills-heading">
          <h2 id="skills-heading">Technical Skills</h2>
          <ul>
            <li>
              <strong>Languages:</strong> JavaScript, TypeScript, Python, HTML5, CSS3
            </li>
            <li>
              <strong>Frontend:</strong> React, Next.js, Tailwind CSS
            </li>
            <li>
              <strong>Graphics &amp; Motion:</strong> Three.js, WebGL, GSAP, Framer Motion
            </li>
            <li>
              <strong>Backend &amp; Desktop:</strong> Node.js, Firebase (Firestore), Electron
            </li>
            <li>
              <strong>Tools:</strong> Git, Linux, Vite, VS Code
            </li>
          </ul>
        </section>

        <section aria-labelledby="projects-heading">
          <h2 id="projects-heading">Open Source &amp; Independent Engineering Projects</h2>
          {projectsData.map((project) => {
            const urlLabel = project.liveUrl || project.githubUrl;
            const cleanUrl = urlLabel ? urlLabel.replace(/^https?:\/\//, '') : '';
            const bullets = project.features ? project.features.slice(0, 2) : [];
            return (
              <div key={project.id}>
                <h3>
                  {project.title}
                  {urlLabel && (
                    <>
                      {' — '}
                      <a href={urlLabel}>{cleanUrl}</a>
                    </>
                  )}
                </h3>
                <ul>
                  <li>{project.description}</li>
                  {bullets.map((b) => (
                    <li key={b}>{b}.</li>
                  ))}
                  <li>
                    <strong>Tech Stack:</strong> {project.techStack.join(', ')}
                  </li>
                </ul>
              </div>
            );
          })}
        </section>
      </main>
    </div>
  );
}
