import styled from "styled-components";
import { Link } from "react-router-dom";
import Button from "../components/Button";
import Card from "../components/Card";

const Hero = styled.section`
  text-align: center;
  padding: 80px 24px 60px;
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: white;
`;

const HeroTitle = styled.h1`
  font-size: clamp(36px, 5vw, 64px);
  font-weight: 800;
  line-height: 1.1;
  margin-bottom: 20px;
  span {
    color: #ffd700;
  }
`;

const HeroSub = styled.p`
  font-size: 18px;
  opacity: 0.8;
  max-width: 560px;
  margin: 0 auto 36px;
`;

const Section = styled.section`
  padding: 64px 60px;
  max-width: 1200px;
  margin: 0 auto;
`;

const Grid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 24px;
  margin-top: 32px;
`;

const ValueCard = styled(Card)`
  text-align: center;
  padding: 32px 24px;
`;

const Emoji = styled.div`
  font-size: 36px;
  margin-bottom: 12px;
`;

const values = [
  {
    emoji: "🔭",
    title: "Любопытство",
    desc: "Поощряем стремление исследовать и задавать вопросы",
  },
  {
    emoji: "🤝",
    title: "Команда",
    desc: "Коллаборация как основа научных открытий",
  },
  {
    emoji: "💡",
    title: "Инновации",
    desc: "Поощряем креативность и эксперименты",
  },
  {
    emoji: "🌱",
    title: "Growth Mindset",
    desc: "Развиваем устойчивость и гибкость мышления",
  },
];

const Home = () => (
  <>
    <Hero>
      <HeroTitle>
        Каждый ребёнок — <span>звезда ✦</span>
      </HeroTitle>
      <HeroSub>
        Supernova — образовательный центр в Бишкеке, где любопытство
        превращается в силу, а скрытый потенциал раскрывается как сверхновая.
      </HeroSub>
      <Link to="/courses">
        <Button>Посмотреть курсы</Button>
      </Link>
    </Hero>

    <Section>
      <h2 style={{ fontSize: 28, fontWeight: 700, marginBottom: 8 }}>
        Наши ценности
      </h2>
      <Grid>
        {values.map((v) => (
          <ValueCard key={v.title} hoverable>
            <Emoji>{v.emoji}</Emoji>
            <h3 style={{ marginBottom: 10 }}>{v.title}</h3>
            <p style={{ color: "#6B7280", fontSize: 14 }}>{v.desc}</p>
          </ValueCard>
        ))}
      </Grid>
    </Section>
  </>
);

export default Home;
