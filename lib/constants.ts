import { BlogPost, Review, Therapist } from "./types";

export const COLORS = {
  primary: "#00B4DB", // Turquoise Blue
  secondary: "#FF9966", // Coral Orange
  accent: "#22C55E", // Tropical Green
};

export const THERAPISTS: Therapist[] = [
  {
    id: "1",
    name: "ひな",
    age: 19,
    height: 156,
    bustCup: "C",
    joinedDate: "2024-05-20",
    tags: ["新人", "スレンダー", "聞き上手"],
    imageUrl: "https://picsum.photos/seed/hina/400/600",
    isNew: true,
    comment: "はじめたばかりですが、一生懸命癒します！",
    schedule: "12:00 - 21:00",
  },
  {
    id: "2",
    name: "くるみ",
    age: 21,
    height: 152,
    bustCup: "E",
    joinedDate: "2024-04-10",
    tags: ["愛嬌満点", "小悪魔系", "指圧得意"],
    imageUrl: "https://picsum.photos/seed/kurumi/400/600",
    comment: "癒やしとおしゃべり、どっちも大好きです♪",
    schedule: "14:00 - 23:00",
  },
  {
    id: "3",
    name: "ゆあ",
    age: 18,
    height: 162,
    bustCup: "D",
    joinedDate: "2024-05-15",
    tags: ["新人", "美脚", "清楚系", "リフレッシュ"],
    imageUrl: "https://picsum.photos/seed/yua/400/600",
    isNew: true,
    comment: "現役大学生です。非日常な時間を過ごしませんか？",
    schedule: "18:00 - 24:00",
  },
  {
    id: "4",
    name: "みあ",
    age: 23,
    height: 158,
    bustCup: "F",
    joinedDate: "2023-12-01",
    tags: ["お姉さん系", "包容力", "アロマ"],
    imageUrl: "https://picsum.photos/seed/mia/400/600",
    comment: "日頃の疲れを忘れさせてあげますね。",
    schedule: "10:00 - 19:00",
  },
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "b1",
    therapistId: "1",
    therapistName: "ひな",
    title: "はじめまして！ひなです🌺",
    content:
      "今日からトロピカルSPAで働くことになりました！南国の雰囲気がとっても素敵なお店でドキドキしています。一生懸命頑張るので、ぜひ会いに来てくださいね✨",
    date: "2024.05.20",
    imageUrl: "https://picsum.photos/seed/blog1/600/800",
  },
  {
    id: "b2",
    therapistId: "2",
    therapistName: "くるみ",
    title: "お気に入りの入浴剤紹介🛁",
    content:
      "最近ハマっているプルメリアの香りの入浴剤を紹介します♪ お店でも似たような香りがするので、お仕事中もリラックスできちゃいます。皆さんの癒やし方法も教えてください！",
    date: "2024.05.18",
    imageUrl: "https://picsum.photos/seed/blog2/600/800",
  },
  {
    id: "b3",
    therapistId: "3",
    therapistName: "ゆあ",
    title: "パンケーキ食べに行きました🥞",
    content:
      "お休みの日に友達とハワイアンパンケーキを食べに行きました！生クリームたっぷりで幸せでした〜。トロピカルな気分になったので、お仕事も頑張れそうです🏝️",
    date: "2024.05.17",
    imageUrl: "https://picsum.photos/seed/blog3/600/800",
  },
  {
    id: "b4",
    therapistId: "4",
    therapistName: "みあ",
    title: "新しいアロマオイル✨",
    content:
      "お店に新しいアロマオイルが届きました！とっても良い香りで、マッサージ中もさらに癒やされること間違いなしです。心も身体もリフレッシュしに来てくださいね。",
    date: "2024.05.15",
    imageUrl: "https://picsum.photos/seed/blog4/600/800",
  },
];

export const REVIEWS: Review[] = [
  {
    id: "r1",
    userName: "T.K 様",
    rating: 5,
    comment:
      "ひなちゃん、新人とは思えないくらい丁寧な施術で最高でした。十三で一番の癒やしスポットです。",
    date: "2024.05.15",
    therapistName: "ひな",
  },
  {
    id: "r2",
    userName: "匿名希望 様",
    rating: 4,
    comment:
      "お店の雰囲気が本当にリゾート。くるみさんの笑顔に癒やされました。また行きます。",
    date: "2024.05.12",
    therapistName: "くるみ",
  },
];
