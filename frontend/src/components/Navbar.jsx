import styled from "styled-components";
import { Link } from "react-router-dom";
import Button from "./Button";

const Nav = styled.nav`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 18px 60px;
  background: ${({ theme }) => theme.colors.white};
  box-shadow: 0 1px 12px rgba(0, 0, 0, 0.06);
  position: sticky;
  top: 0;
  z-index: 100;
`;

const Logo = styled(Link)`
  font-size: 22px;
  font-weight: 800;
  color: ${({ theme }) => theme.colors.primary};
  span {
    color: ${({ theme }) => theme.colors.accent};
  }
`;

const Links = styled.div`
  display: flex;
  gap: 32px;
  a {
    font-size: 15px;
    color: ${({ theme }) => theme.colors.text};
    font-weight: 500;
    &:hover {
      color: ${({ theme }) => theme.colors.accent};
    }
  }
`;

const Navbar = () => (
  <Nav>
    <Logo to="/">
      Super<span>Nova</span> ✦
    </Logo>
    <Links>
      <Link to="/">Главная</Link>
      <Link to="/courses">Курсы</Link>
    </Links>
    <Link to="/enroll">
      <Button size="sm">Записаться</Button>
    </Link>
  </Nav>
);

export default Navbar;
