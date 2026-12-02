export const PEOPLE = ["Anushka", "Christina", "Jhanvi", "Bobby", "Karthik", "Kaira"] as const;

export type Me = {
  id: number;
  name: string;
  role: "admin" | "member";
  address: string;
  budget: number;
  profile_complete: boolean;
  has_photo: boolean;
  photo_v: number;
};

export type Question = { id: number; position: number; prompt: string };
export type Answer = { question_id: number; answer: string };
export type Profile = { address: string; answers: Answer[] };

export type StatusUser = {
  id: number;
  name: string;
  complete: boolean;
  has_photo: boolean;
  photo_v: number;
};
export type Status = { users: StatusUser[]; draw_done: boolean };

export type GifteeData = {
  id: number;
  name: string;
  address: string;
  budget: number;
  photo_v: number;
  wishes: { prompt: string; answer: string }[];
};
export type Assignment = { drawn: boolean; giftee?: GifteeData };