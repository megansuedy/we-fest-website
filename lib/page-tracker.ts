export const statuses = ['Not started','In progress','Needs content','Ready for review','Approved'] as const;
export type Progress = {slug:string;status:string;contentNeeds:string;notes:string;owner:string;updatedAt:string;updatedBy:string};
export const trackerEditorEmail = 'megan@spotlightmediafargo.com';

export type PublicProgress = Pick<Progress, 'slug' | 'status'>;

export const archivedProgress: {asOf: string; pages: PublicProgress[]} = {
  asOf: 'November 24, 2026',
  pages: [{slug: 'home', status: 'Ready for review'}],
};
