import styled from "@emotion/styled";

export default function TestHeader() {
  return (
    <Wrapper><Btn><img src="/src/assets/Test_left.svg" alt="" /></Btn>
      
      <Title>전공 성향 테스트</Title>
      <Btn><img src="/src/assets/right.svg" alt="" /></Btn>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  height: 72px;
  border-radius: 10px;
  background-color: #3f3f3f;
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 36px;
  img {
    width: 48px;
    height: 48px;
  }
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
`;

const Title = styled.p`
  font-size: 16px;
  font-weight: 500;
  color: white;
`;

const Btn = styled.button`
  background-color: rgba(0, 0, 0, 0);
  border: none;
`