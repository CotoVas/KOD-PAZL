import { Outlet } from 'react-router';
import styled from '@emotion/styled';

const Wrapper = styled.div`
  display: flex;
  min-height: 100vh;

  @media (max-width: 600px) {
    flex-direction: column;
  }
`;

const Sidebar = styled.aside`
  width: 260px;
  flex-shrink: 0;
  padding: 24px 16px;
  background-color: #1a202c;
  color: #fff;
  border-right: 1px solid #000;

  @media (max-width: 600px) {
    width: 100%;
    border-right: none;
    border-bottom: 1px solid #000;
  }
`;

const Main = styled.main`
  flex: 1;
  padding: 24px;
  background-color: #fff;
`;

export function AdminLayout() {
  return (
    <Wrapper>
      <Sidebar>
        <h2>Панель администратора</h2>
        <p>Здесь будет навигация</p>
      </Sidebar>
      <Main>
        <Outlet />
      </Main>
    </Wrapper>
  );
}