import styled from "@emotion/styled";
import SentUrl from "../../assets/sent.svg"

export default function SentButton() {
  return (
    <Btn>
      <img src={SentUrl} />
    </Btn>
  );
}

const Btn = styled.button`
  background-color: #02fd80;
  margin: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  width: 42px;
  height: 42px;
  flex-shrink: 0;
  border-radius: 100px;
  border: none;
  outline: none;
  box-shadow: 0 4px 10px rgba(0, 0, 0, 0.25);
`;
