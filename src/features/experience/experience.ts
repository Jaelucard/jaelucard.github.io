export interface Experience {
  title: string;
  organization: string;
  note: string;
  time: string;
}

export const experience: Experience[] = [
  {
    title: 'Computer Vision Intern',
    organization: 'MolarData',
    time: 'Oct to Dec 2025',
    note: 'In Hangzhou, I checked AI-generated labels, corrected annotations and added training images. I also helped build a photo editor that lets photographers adjust the focal length after a shot and use AI to extend the scene beyond the frame.',
  },
  {
    title: 'Database Management Assistant',
    organization: 'MINDEF',
    time: 'Mar 2022 to Feb 2024',
    note: 'I maintained service injury claims records for the Singapore Armed Forces, answered enquiries and checked cases before payment. I combined repeated review and payment steps into a single Excel VBA macro to reduce manual entry.',
  },
];
