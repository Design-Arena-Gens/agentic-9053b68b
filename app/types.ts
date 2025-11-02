export type Topic = {
  id: string;
  name: string;
  mastered: boolean;
};

export type Course = {
  id: string;
  title: string;
  code: string;
  topics: Topic[];
};
