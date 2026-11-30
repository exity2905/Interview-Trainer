export type Topic = string;

export type TopicItem = {
  id: Topic;
  label: string;
  image_url: string | null;
};

export type Question = {
    topic: Topic,
    id: number,
    text: string,
    explanation: string
}

export type Rating = "good" | "partially" | "bad"


 