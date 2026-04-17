import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import styled from "styled-components";
import axios from "axios";
import Card from "../components/Card";
import Input from "../components/Input";
import Button from "../components/Button";

const Page = styled.div`
  max-width: 520px;
  margin: 60px auto;
  padding: 0 24px;
`;

const Success = styled.div`
  text-align: center;
  padding: 40px;
  font-size: 18px;
  color: ${({ theme }) => theme.colors.success};
`;

const Enroll = () => {
  const [params] = useSearchParams();
  const courseId = params.get("course") || "";
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    course: courseId,
    grade: "",
  });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async () => {
    if (!form.name || !form.phone || !form.course) {
      alert("Пожалуйста, заполните обязательные поля: Имя, Телефон и Курс");
      return;
    }

    setLoading(true);
    try {
      await axios.post("http://localhost:5000/api/enrollments", form);
      setSent(true);
    } catch (err) {
      const errorMsg = err.response?.data?.message || "Ошибка сервера";
      alert(`Ошибка: ${errorMsg}`);
    }
    setLoading(false);
  };

  if (sent) return <Success>✅ Заявка принята! Мы свяжемся с вами.</Success>;

  return (
    <Page>
      <h1 style={{ fontSize: 28, fontWeight: 800, marginBottom: 8 }}>
        Записаться на курс
      </h1>
      <p style={{ color: "#6B7280", marginBottom: 28 }}>
        Оставьте заявку и мы свяжемся с вами в ближайшее время.
      </p>
      <Card>
        <Input
          label="Имя ребёнка"
          name="name"
          placeholder="Айдана Бекова"
          value={form.name}
          onChange={handleChange}
          required
        />
        <Input
          label="Класс"
          name="grade"
          placeholder="7 класс"
          value={form.grade}
          onChange={handleChange}
        />
        <Input
          label="Телефон родителя"
          name="phone"
          type="tel"
          placeholder="+996 700 000000"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <Input
          label="Email"
          name="email"
          type="email"
          placeholder="email@example.com"
          value={form.email}
          onChange={handleChange}
        />
        <Input
          label="Курс"
          name="course"
          placeholder="mars / simpleai / math / sciencecamp"
          value={form.course}
          onChange={handleChange}
        />
        <Button fullWidth onClick={handleSubmit} disabled={loading}>
          {loading ? "Отправляем..." : "Отправить заявку →"}
        </Button>
      </Card>
    </Page>
  );
};

export default Enroll;
