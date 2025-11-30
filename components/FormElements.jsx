import styled from 'styled-components'

export const FormWrap = styled.div`
  min-height: calc(100vh - 64px);
  width: 100%;
  display: flex;
  align-items: flex-start;
  justify-content: center;
  padding: 120px 24px;
  background: linear-gradient(180deg,var(--bg-gradient-1),var(--bg-gradient-2));
  position: relative;
  overflow: hidden;
`;

export const FormBox = styled.div`
  width:360px;
  background:white;
  padding:16px;
  border-radius:8px;
  box-shadow:0 8px 24px rgba(2,6,23,0.06);
  @media (max-width: 768px) {
    width:100%;
    max-width:360px;
    padding:12px;
  }
`;

export const Title = styled.h1`
  margin:0 0 12px 0;
  font-size:1.15rem;
  color:var(--text-900);
  text-align:center;
`;

export const Field = styled.div`
  margin-bottom:8px;
`;

export const Label = styled.label`
  display:block;
  margin-bottom:2px;
  font-size:0.8rem;
  color:var(--text-700);
  font-weight:500;
`;

export const Input = styled.input`
  width:100%;
  padding:6px 8px;
  border-radius:6px;
  border:1px solid ${p => p.$error ? 'var(--error)' : '#e5e7eb'};
  background:${p => p.$error ? 'var(--error-bg)' : 'white'};
  font-size:0.9rem;
  transition:all 0.2s;
  &:focus {
    outline:none;
    border-color:var(--accent-1);
    box-shadow:0 0 0 3px var(--accent-1-alpha);
  }
`;

export const FormError = styled.div`
  color:var(--error);
  font-size:0.75rem;
  margin-top:2px;
`;

export const SubmitButton = styled.button`
  width:100%;
  padding:8px;
  background:${p => p.$variant === 'student' ? 'linear-gradient(90deg,var(--accent-3),var(--accent-1))' : 'linear-gradient(90deg,var(--accent-1),var(--accent-2))'};
  color:white;
  border-radius:6px;
  border:0;
  cursor:pointer;
  font-weight:700;
  transition:all 0.2s;
  &:hover {
    transform:translateY(-1px);
    box-shadow:0 4px 12px rgba(0,0,0,0.1);
  }
  &:disabled {
    opacity:0.7;
    cursor:not-allowed;
    transform:none;
  }
`;

export const Footer = styled.div`
  margin-top:12px;
  text-align:center;
  color:var(--muted);
  font-size:0.8rem;
  a {
    color:var(--accent-1);
    text-decoration:none;
    font-weight:500;
    &:hover {
      text-decoration:underline;
    }
  }
`;