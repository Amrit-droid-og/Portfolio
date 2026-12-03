/* ════════════════════════════════════════════════════════════════════
   VIDEO EDITING WORK: edit this list to show your real edits.

   Each entry becomes a card that fans out of the "Video Editing" folder.
   - title      What the video is.
   - tag        Style / your role, e.g. "Short-Form / Reels", "YouTube Edit".
   - thumbnail  Image path. Put files in public/video-editing/ and reference
                them as './video-editing/your-file.webp' (or use a full https URL).
   - videoUrl   A YouTube link (watch, youtu.be or Shorts), a Vimeo link,
                or a direct .mp4 / .webm file. Leave '' while you don't have one:
                the card then says "Video coming soon".
   - vertical   true for 9:16 videos (Reels / Shorts / TikTok) so the player
                opens in portrait.

   The first three thumbnails also peek out of the closed folder.
   Everything below is a PLACEHOLDER: replace it before deploying.
   ════════════════════════════════════════════════════════════════════ */
export const videoEditingProjects = [
  {
    title: 'Founder Story: Day One',
    tag: 'Founder Documentary',
    thumbnail: './video-editing/thumb-1.webp',
    videoUrl: '',
    vertical: false,
  },
  {
    title: '60-Second Product Launch',
    tag: 'Short-Form / Reels',
    thumbnail: './video-editing/thumb-2.webp',
    videoUrl: '',
    vertical: true,
  },
  {
    title: 'Creator Vlog: Behind the Build',
    tag: 'YouTube Edit',
    thumbnail: './video-editing/thumb-3.webp',
    videoUrl: '',
    vertical: false,
  },
  {
    title: 'Podcast Highlights',
    tag: 'Short-Form / Clips',
    thumbnail: './video-editing/thumb-4.webp',
    videoUrl: '',
    vertical: true,
  },
  {
    title: 'Brand Motion Intro',
    tag: 'Motion Graphics',
    thumbnail: './video-editing/thumb-5.webp',
    videoUrl: '',
    vertical: false,
  },
];
