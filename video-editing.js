/* ════════════════════════════════════════════════════════════════════
   VIDEO EDITING WORK: edit this list to show your real edits.

   Each entry becomes a card that fans out of the "Video Editing" folder.
   - title      What the video is.
   - tag        Style / your role, e.g. "Short-Form / Reels", "YouTube Edit".
   - thumbnail  Image path. Put files in public/video-editing/ and reference
                them as './video-editing/your-file.webp' (or use a full https URL).
   - videoUrl   A YouTube link (watch, youtu.be or Shorts), a Vimeo link,
                a Google Drive share link (file must be shared "Anyone with the link"),
                or a direct .mp4 / .webm file. Leave '' while you don't have one:
                the card then says "Video coming soon".
   - vertical   true for 9:16 videos (Reels / Shorts / TikTok) so the player
                opens in portrait.

   The first three thumbnails also peek out of the closed folder.
   ════════════════════════════════════════════════════════════════════ */
export const videoEditingProjects = [
  {
    title: '3 Steps to Lose Body Fat',
    tag: 'YouTube Edit · Solo Psyche',
    thumbnail: './video-editing/solo-psyche-3-steps.webp',
    videoUrl: 'https://youtu.be/zCEISHRAYN4',
    vertical: false,
  },
  {
    title: 'Losing Skinny Fat Isn’t Complicated',
    tag: 'YouTube Edit · Solo Psyche',
    thumbnail: './video-editing/solo-psyche-skinny-fat.webp',
    videoUrl: 'https://youtu.be/oPMrkKQ5aeE',
    vertical: false,
  },
  {
    title: 'Creator Talking-Head Edit',
    tag: 'Talking-Head / Creator',
    thumbnail: './video-editing/creator-talking-head.webp',
    videoUrl: 'https://drive.google.com/file/d/1LQtxON_Pd3zOC6qhI_EBWwZ54STjZvKW/view?usp=sharing',
    vertical: false,
  },
];
