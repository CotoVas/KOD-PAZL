import { Outlet } from 'react-router';
import styled from '@emotion/styled';
import { NavLink } from 'react-router';
import { TestIcon } from '../icons/Icon';
import { StatsIcon } from '../icons/Icon';
import { ProfileIcon } from '../icons/Icon';

const Wrapper = styled.div`
    display: flex;
    min-height: 100vh;
`;

const Aside = styled.aside`
    display: flex;
    flex-direction: column;
    gap: 10px;
    width: 250px;
    padding: 20px;
    background-color: #f8f9fa;
    border-right: 1px solid #e9ecef;
`;

const Container = styled.div`
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px;
`;

const Main = styled.main`
    flex: 1;
    padding: 20px;
`;

// Вот это ключевое - стилизованный NavLink с поддержкой active
const StyledNavLink = styled(NavLink)`
    color: rgba(9, 9, 11, 1);
    padding: 10px;
    border-radius: 10px;
    transition: all 0.2s ease 0s;
    text-decoration: none;
    
    &.active {
        color: rgba(14, 115, 246, 1);
        background-color: rgba(232, 245, 255, 1);
    }
    
    &:hover {
        color: #69a9fc;
        background-color: #f5faff;
    }
`;

export function AppLayout() {
    return (
        <Wrapper>
            <Aside>
                <StyledNavLink to="/app/tests">
                    <Container>
                        <TestIcon /> Тестирования
                    </Container>
                </StyledNavLink>
                <StyledNavLink to="/app/stats">
                    <Container>
                        <StatsIcon /> Статистика
                    </Container>
                </StyledNavLink>
                <StyledNavLink to="/app/profile">
                    <Container>
                        <ProfileIcon /> Профиль
                    </Container>
                </StyledNavLink>
            </Aside>

            <Main>
                <Outlet />
            </Main>
        </Wrapper>
    );
}