import styled from "styled-components";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";
import Card from "../components/Card";
import Button from "../components/Button";

const Page = styled.div`
  max-width: 1200px;
  margin: 0 auto;
  padding: 48px 60px;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 28px;
  margin-top: 32px;
`;

const Tag = styled.span`
  background: ${({ color }) => color + "22"};
  color: ${({ color }) => color};
  padding: 4px 12px;
  border-radius: 99px;
  font-size: 12px;
  font-weight: 600;
`;

const Courses = () => {
  const { list } = useSelector((state) => state.courses);
  return (
    <Page>
      <h1 style={{ fontSize: 32, fontWeight: 800 }}>Наши курсы</h1>
      <p style={{ color: "#6B7280", marginTop: 8 }}>
        Офлайн-программы в Парке Высоких Технологий, ул. Чуй 265/1
      </p>
      <Grid>
        {list.map((course) => (
          <Card key={course.id} hoverable>
            <div style={{ fontSize: 40, marginBottom: 12 }}>{course.emoji}</div>
            <Tag color={course.color}>{course.grade}</Tag>
            <h2 style={{ fontSize: 18, fontWeight: 700, margin: "12px 0 8px" }}>
              {course.title}
            </h2>
            <p
              style={{
                color: "#6B7280",
                fontSize: 14,
                marginBottom: 16,
                lineHeight: 1.6,
              }}
            >
              {course.description}
            </p>
            <div style={{ fontSize: 13, color: "#9CA3AF", marginBottom: 16 }}>
              ⏱ {course.duration} · 📅 {course.schedule}
            </div>
            {course.price && (
              <div
                style={{ fontWeight: 700, color: "#F59E0B", marginBottom: 12 }}
              >
                💳 {course.price}
              </div>
            )}
            <Link to={`/enroll?course=${course.id}`}>
              <Button fullWidth>Записаться</Button>
            </Link>
          </Card>
        ))}
      </Grid>
    </Page>
  );
};

export default Courses;
