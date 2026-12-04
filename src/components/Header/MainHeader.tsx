import styled from "@emotion/styled";
import React from "react";
import { Navigate, useNavigate } from "react-router-dom";
import { UserAPI } from "../../API/Api";

export default function MainHeader() {
  const navigate = useNavigate();

  const GoMypage = async () => {
    //네비게이션 위치
    try {
      const UserData = await UserAPI();
      if (UserData) {
        navigate("/my");
      }
    } catch (none) {
      alert("로그인 해주세요");
      navigate("/login");
    }
  };

  return (
    <Wrapper>
      <Btn>
        <img src="/src/assets/Logo.svg" alt="로고" />
      </Btn>
      <Btn onClick={GoMypage}>
        <img src="/src/assets/person.svg" alt="마이페이지" />
      </Btn>
    </Wrapper>
  );
}

const Wrapper = styled.div`
  height: 62px;
  border-radius: 10px;
  background-color: #3f3f3f;
  box-shadow: 0 -4px 10px rgba(0, 0, 0, 0.25);
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 0 36px;
  img {
    width: 24px;
    height: 24px;
  }
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
`;

const Btn = styled.button`
  background-color: rgba(0, 0, 0, 0);
  border: none;
`;
