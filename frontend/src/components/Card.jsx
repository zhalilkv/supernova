import styled from "styled-components";

const StyledCard = styled.div`
  background: ${({ theme }) => theme.colors.white};
  border-radius: ${({ theme }) => theme.radius};
  box-shadow: ${({ theme }) => theme.shadow};
  padding: ${({ padding }) => padding || "24px"};
  transition: transform 0.2s;
  ${({ hoverable }) => hoverable && "&:hover { transform: translateY(-4px); }"}
`;

const Card = ({ children, padding, hoverable, style }) => (
  <StyledCard padding={padding} hoverable={hoverable} style={style}>
    {children}
  </StyledCard>
);

export default Card;
