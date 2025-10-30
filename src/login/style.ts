import styled from 'styled-components';
import Logo from '../assets/ImageFundo.png'

export const Body = styled.div`
  width: 100vw;
  height: 100vh;
  margin: 0;
  padding: 0;
  display: flex;
  background-image: url(${Logo});
  background-size: cover;
  background-position: center;
  overflow: hidden; 
`;

export const BlockTransparent = styled.div`
  display: block;
  width: 33%;
  height: 100%;
  background: transparent;
  border-right: 1px solid rgba(255, 255, 255, .6);
  backdrop-filter: blur(10px);
 
`
export const Block = styled.div`
 display: block;
 width: 40%;
 margin-left: 5rem;
 margin-top: 13rem;
`
export const BlockTitleLogo = styled.div`
  display: flex;
  letter-spacing: 5px;
  width: 100%;
  height: 100%;
`

export const Title = styled.p`
  color: #FFFFFF;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  font-size: 60px;
  font-weight: 500;
  letter-spacing: 3px;
`

export const BlockLogo = styled.div`

`

export const LogoTitle = styled.img`
  width: 60px;
  margin-top: 10%;
` 

export const Form = styled.form`
  line-height: 4.5rem;
`

export const BoxUser = styled.div`
 background: transparent;
 display: flex;
 align-items: center;
 justify-content: space-between;
 width: 19rem;
 border-bottom: 1px solid white;
 margin-top: 1.5rem;

`

export const Person = styled.i`
    &.bi-person {
    color: white;
    font-size: 1.4rem;
    margin: 0%;
    padding: 0%;
  }

`

export const InputUser = styled.input`
  width: 50rem;
  height: 2rem;
  background: none;
  border: none;
  font-weight: 100;
  font-size: 14px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  outline: none;
  color: white;

  &::placeholder {
    color: #D9D9D8;
  }
`
export const BoxPassword = styled.div`
 background: transparent;
 display: flex;
 align-items: center;
 justify-content: space-between;
 width: 19rem;
 border-bottom: 1px solid white;
 margin-top: 2rem;

`
export const Blockerror = styled.div`
  width: 15rem;

`

export const Password = styled.i`
  &.bi-eye {
    color: white;
    font-size: 1.4rem;
    margin: 0%;
    padding: 0%;
  }
  &.bi-eye-slash{
    color: white;
    font-size: 1.4rem;
    margin: 0%;
    padding: 0%;
  }
`;

export const InputPassword = styled.input`
  width: 50rem;
  height: 2rem;
  background: none;
  border: none;
  font-weight: 100;
  font-size: 14px;
  font-family: system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu, Cantarell, 'Open Sans', 'Helvetica Neue', sans-serif;
  outline: none;
  color: white;

  &::placeholder {
    color: #D9D9D8;
  }
`
export const Buttom = styled.button`
  width: 19rem;
  height: 2rem;
  margin-top: 3rem;
  
`