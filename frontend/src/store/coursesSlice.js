import { createSlice } from "@reduxjs/toolkit";

const courses = [
  {
    id: "mars",
    title: "Экспедиция на Марс",
    emoji: "🚀",
    subtitle: "Физика, Химия, Биология",
    description:
      "Двухмесячная программа в формате марсианской экспедиции для 6–8 классов. Только эксперименты и реальные задачи.",
    duration: "2 месяца",
    schedule: "Суббота, 10:00–13:00",
    format: "Оффлайн · ПВТ, ул. Чуй 265/1",
    grade: "6–8 класс",
    color: "#FF6B6B",
  },
  {
    id: "simpleai",
    title: "Simple AI",
    emoji: "🤖",
    subtitle: "AI + Логика + Product Thinking",
    description:
      "За 6 недель ученики 5–8 классов создадут 6 реальных цифровых продуктов без сложного программирования.",
    duration: "6 недель",
    schedule: "Суббота, 10:00–13:00",
    format: "Оффлайн · ПВТ, ул. Чуй 265/1",
    grade: "5–8 класс",
    color: "#4F8EF7",
  },
  {
    id: "math",
    title: "Математика на английском с 0",
    emoji: "📐",
    subtitle: "Math + English",
    description:
      "Курс для тех, кто хочет понять математику с нуля и освоить английскую математическую терминологию.",
    duration: "2 месяца",
    schedule: "Суббота",
    format: "Оффлайн · ПВТ, ул. Чуй 265/1",
    grade: "6–8 класс",
    color: "#10B981",
  },
  {
    id: "sciencecamp",
    title: "Science Camp",
    emoji: "🧪",
    subtitle: "Физика · Химия · Робототехника",
    description:
      "5-дневная научная смена во время каникул. Эксперименты, проекты и питчинг в финале.",
    duration: "5 дней",
    schedule: "Во время каникул",
    format: "Оффлайн · ПВТ, ул. Чуй 265/1",
    grade: "6–8 класс",
    color: "#8B5CF6",
  },
  {
    id: "women-ai",
    title: "AI-мастер-класс для женщин",
    emoji: "🤍",
    subtitle: "AI для жизни и бизнеса",
    description:
      "За 3 часа создайте свой мини-цифровой продукт с помощью ИИ. Для женщин любого возраста. При поддержке Cayu AI.",
    duration: "3 часа",
    schedule: "Каждый месяц, 13:30",
    format: "Оффлайн · ПВТ, ул. Чуй 265/1",
    grade: "Женщины любого возраста",
    price: "500 сом",
    color: "#F59E0B",
  },
];

const coursesSlice = createSlice({
  name: "courses",
  initialState: { list: courses, selected: null },
  reducers: {
    selectCourse: (state, action) => {
      state.selected = state.list.find((c) => c.id === action.payload) || null;
    },
  },
});

export const { selectCourse } = coursesSlice.actions;
export default coursesSlice.reducer;
