import styled from "@emotion/styled";
import LogoUrl from "../assets/Logo.svg";

export default function Landing() {
  return (
    <Wrapper>
      <Logo src={LogoUrl} />
      <Text>놀면서 배우는</Text>
      <Text>AI 챗봇 플랫폼</Text>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  text-align: center;
  gap: 6px;
`;

const Text = styled.p`
  font-size: 24px;
  font-weight: 700;
  color: #fff;
`;

const Logo = styled.img``;
