export const statuses = ['Not started','In progress','Needs content','Ready for review','Approved'] as const;
export type Progress = {slug:string;status:string;contentNeeds:string;notes:string;owner:string;updatedAt:string;updatedBy:string};
export const trackerEditorEmail = 'megan@spotlightmediafargo.com';
