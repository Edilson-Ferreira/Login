import  { ChangeEvent, FormEvent, useState } from "react";
import { Block, BlockLogo, BlockTitleLogo, BlockTransparent, Blockerror, Body, BoxPassword, BoxUser, Buttom, Form, InputPassword, InputUser, LogoTitle, Password, Person, Title } from "./style";
import LogoJogoDaVelha from '../assets/Logo2.png';

export function Login() {
  const [newEnviar, setNewEnviar] = useState('');
  const [newPassword, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [formSubmitted, setFormSubmitted] = useState(false);

  function handleInputChange(e: ChangeEvent<HTMLInputElement>) {
    setNewEnviar(e.target.value);
  }

  function handleOnChangePassword(e: ChangeEvent<HTMLInputElement>) {
    setPassword(e.target.value);
  }

  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!newEnviar || !newPassword) {
      setFormSubmitted(true);
      return; 
    }
    console.log(newEnviar);
    console.log(newPassword);
    setNewEnviar('');
    setPassword('');
    setFormSubmitted(false);
  }

  function togglePasswordVisibility() {
    setShowPassword(!showPassword);
  }
 
  return (
    <Body>
      <BlockTransparent>
        <Block>
          <BlockTitleLogo>
            <Title>SuaLogo</Title>
            <BlockLogo>
              <LogoTitle src={LogoJogoDaVelha} alt="Logo de Jogo da Velha na cor branca" />
            </BlockLogo>
          </BlockTitleLogo>
          <Form onSubmit={handleSubmit}>
            <BoxUser>
              <InputUser 
                type="text" 
                placeholder="Usuário" 
                id="User" 
                value={newEnviar}
                onChange={handleInputChange}
              />
              <Person className="bi bi-person"></Person>
            </BoxUser>

            <BoxPassword>
              <InputPassword 
                type={showPassword ? "text" : "password"} 
                placeholder="Senha" 
                id="senha" 
                value={newPassword}
                onChange={handleOnChangePassword}
              />
              <Password 
                className={`bi ${showPassword ? "bi-eye" : "bi-eye-slash"}`} 
                onClick={togglePasswordVisibility}
              />
            </BoxPassword>
            {formSubmitted && (!newEnviar || !newPassword) && (
              <Blockerror style={{ color: 'red' }}>Por favor, preencha todos os campos.</Blockerror>
            )}
            <Buttom type="submit">ENTRAR</Buttom>
          </Form>
        </Block>
      </BlockTransparent>
    </Body>
  );
}