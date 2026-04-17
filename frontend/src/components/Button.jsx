import styled, { css } from "styled-components";

const variants = {
  primary: css`
    background: ${({ theme }) => theme.colors.accent};
    color: #fff;
    &:hover {
      background: #3a78e0;
    }
  `,
  outline: css`
    background: transparent;
    border: 2px solid ${({ theme }) => theme.colors.accent};
    color: ${({ theme }) => theme.colors.accent};
    &:hover {
      background: ${({ theme }) => theme.colors.accent};
      color: #fff;
    }
  `,
  ghost: css`
    background: transparent;
    color: ${({ theme }) => theme.colors.accent};
    &:hover {
      background: rgba(79, 142, 247, 0.08);
    }
  `,
};

const StyledButton = styled.button`
  padding: 12px 28px;
  border-radius: ${({ theme }) => theme.radius};
  border: none;
  font-size: 15px;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;

  ${({ $variant }) => variants[$variant] || variants.primary}
  ${({ $fullWidth }) => $fullWidth && "width: 100%;"}
  ${({ $size }) => $size === "sm" && "padding: 8px 18px; font-size: 13px;"}
`;

const Button = ({
  children,
  variant = "primary",
  fullWidth,
  size,
  onClick,
  type = "button",
}) => (
  <StyledButton
    $variant={variant}
    $fullWidth={fullWidth}
    $size={size}
    onClick={onClick}
    type={type}
  >
    {children}
  </StyledButton>
);

export default Button;
