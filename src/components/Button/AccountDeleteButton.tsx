import styled from "@emotion/styled";

export default function AccountDeleteButton() {
  return (
    <Wrap>
      <img src="/src/assets/Delete.svg" alt="" />
      <Btn>회원탈퇴 하기</Btn>
    </Wrap>
  );
}

const Wrap = styled.div`
  display: flex;
  flex-direction: row;
  justify-content: center;
  align-items: center;
  padding: 16px 64px;
  gap: 49px;
  img {
    width: 36px;
    height: 36px;
  }
`;

const Btn = styled.button`
  font-weight: 700;
  font-size: 24px;
  color: #ed2b2b;
  background-color: rgba(0, 0, 0, 0);
  border: none;
`;
